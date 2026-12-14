const supabaseUrl = Deno.env.get("SUPABASE_URL");
const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
const familyPasscode = Deno.env.get("FAMILY_PASSCODE");
const allowedOrigin = Deno.env.get("FAMILYLINK_ALLOWED_ORIGIN");

function response(body: unknown, status = 200, origin = "*") {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Headers": "authorization, apikey, content-type",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Vary": "Origin"
    }
  });
}

async function adminRequest(path: string, init: RequestInit = {}) {
  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("Supabase server configuration is missing.");
  }
  const result = await fetch(`${supabaseUrl}/rest/v1/${path}`, {
    ...init,
    headers: {
      "apikey": serviceRoleKey,
      "Authorization": `Bearer ${serviceRoleKey}`,
      "Content-Type": "application/json",
      ...init.headers
    }
  });
  if (!result.ok) {
    throw new Error(`Supabase request failed (${result.status}).`);
  }
  return result.status === 204 ? null : await result.json();
}

async function ipHash(ip: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function secureCompare(left: string, right: string) {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) {
    difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return difference === 0;
}

Deno.serve(async (request) => {
  const origin = request.headers.get("origin") || "";
  const responseOrigin = allowedOrigin || "*";
  if (allowedOrigin && origin !== allowedOrigin) {
    return response({ error: "Origin is not allowed." }, 403, responseOrigin);
  }
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": responseOrigin,
        "Access-Control-Allow-Headers": "authorization, apikey, content-type",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Vary": "Origin"
      }
    });
  }
  if (request.method !== "POST") return response({ error: "Method not allowed." }, 405, responseOrigin);
  if (!familyPasscode || !supabaseUrl || !serviceRoleKey) {
    return response({ error: "Family API is not configured." }, 503, responseOrigin);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return response({ error: "Request body must be valid JSON." }, 400, responseOrigin);
  }
  const passcode = typeof body.passcode === "string" ? body.passcode : "";
  const ip = (request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown").split(",")[0].trim();
  const hashedIp = await ipHash(ip);

  try {
    const blocked = await adminRequest("rpc/is_family_ip_blocked", {
      method: "POST",
      body: JSON.stringify({ p_ip_hash: hashedIp })
    });
    if (blocked === true) return response({ error: "Too many attempts. Try again in 30 minutes." }, 429, responseOrigin);
    if (!secureCompare(passcode, familyPasscode)) {
      await adminRequest("rpc/record_family_passcode_failure", {
        method: "POST",
        body: JSON.stringify({ p_ip_hash: hashedIp })
      });
      return response({ error: "Incorrect family passcode." }, 401, responseOrigin);
    }

    switch (body.action) {
      case "verify":
        return response({ ok: true }, 200, responseOrigin);
      case "chat_list": {
        const messages = await adminRequest("family_chat_messages?select=id,sender,body,created_at&order=created_at.desc&limit=100");
        return response({ messages }, 200, responseOrigin);
      }
      case "chat_send": {
        const sender = typeof body.sender === "string" ? body.sender.trim() : "";
        const message = typeof body.body === "string" ? body.body.trim() : "";
        if (!sender || sender.length > 80 || !message || message.length > 1000) {
          return response({ error: "Sender and message are required." }, 400, responseOrigin);
        }
        const inserted = await adminRequest("family_chat_messages?select=id,sender,body,created_at", {
          method: "POST",
          headers: { "Prefer": "return=representation" },
          body: JSON.stringify({ sender, body: message })
        });
        return response({ message: inserted[0] }, 201, responseOrigin);
      }
      case "scheduled_list": {
        const messages = await adminRequest("family_scheduled_messages?select=id,body,recipient,scheduled_for,status&order=scheduled_for.asc");
        return response({ messages }, 200, responseOrigin);
      }
      case "scheduled_create": {
        const message = typeof body.body === "string" ? body.body.trim() : "";
        const recipient = typeof body.recipient === "string" ? body.recipient.trim() : "";
        const scheduledFor = typeof body.scheduled_for === "string" ? body.scheduled_for : "";
        const recipientDigits = recipient.replace(/\D/g, "");
        if (
          !message || message.length > 1000
          || !/^\+?[0-9()\-\s]{8,24}$/.test(recipient)
          || recipientDigits.length < 8
          || body.recipient_consent !== true
          || !Number.isFinite(Date.parse(scheduledFor))
          || Date.parse(scheduledFor) <= Date.now()
        ) {
          return response({ error: "Enter a message, valid opted-in number, and future send time." }, 400, responseOrigin);
        }
        const inserted = await adminRequest("family_scheduled_messages?select=id,body,recipient,scheduled_for,status", {
          method: "POST",
          headers: { "Prefer": "return=representation" },
          body: JSON.stringify({
            id: crypto.randomUUID(),
            body: message,
            recipient,
            scheduled_for: scheduledFor,
            status: "pending_provider_setup"
          })
        });
        return response({ message: inserted[0] }, 201, responseOrigin);
      }
      case "scheduled_delete": {
        const id = typeof body.id === "string" ? body.id : "";
        if (!id) return response({ error: "A scheduled message ID is required." }, 400, responseOrigin);
        await adminRequest(
          `family_scheduled_messages?id=eq.${encodeURIComponent(id)}&status=eq.pending_provider_setup`,
          { method: "DELETE", headers: { "Prefer": "return=minimal" } }
        );
        return response({ ok: true }, 200, responseOrigin);
      }
      case "scheduled_recipients": {
        const id = typeof body.id === "string" ? body.id : "";
        const recipient = typeof body.recipient === "string" ? body.recipient.trim() : "";
        const recipients = recipient.split(",").map((number) => number.trim()).filter(Boolean);
        const validPhone = (number: string) => {
          const digits = number.replace(/\D/g, "");
          return /^\+?[0-9()\-\s]{8,24}$/.test(number) && digits.length >= 8;
        };
        if (
          !id || body.recipient_consent !== true
          || recipients.length < 1 || recipients.length > 20
          || !recipients.every(validPhone)
        ) {
          return response({ error: "Enter opted-in family phone numbers, separated by commas." }, 400, responseOrigin);
        }
        const updated = await adminRequest(
          `family_scheduled_messages?id=eq.${encodeURIComponent(id)}&status=eq.pending_provider_setup&select=id`,
          {
            method: "PATCH",
            headers: { "Prefer": "return=representation" },
            body: JSON.stringify({ recipient })
          }
        );
        if (updated.length === 0) return response({ error: "Scheduled message is unavailable or no longer editable." }, 404, responseOrigin);
        return response({ ok: true }, 200, responseOrigin);
      }
      default:
        return response({ error: "Unsupported action." }, 400, responseOrigin);
    }
  } catch (error) {
    return response({ error: error instanceof Error ? error.message : "Family API request failed." }, 503, responseOrigin);
  }
});
