const supabaseUrl = Deno.env.get("SUPABASE_URL");
const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
const ownerEmail = Deno.env.get("FAMILY_OWNER_EMAIL")?.trim().toLowerCase();
const allowedOrigin = Deno.env.get("FAMILYLINK_ALLOWED_ORIGIN");
const supabaseConfigKey = Deno.env.get("SUPABASE_ANON_KEY");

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

async function getAuthenticatedUser(token: string): Promise<{
  id: string;
  email: string;
  email_confirmed_at?: string | null;
} | null> {
  if (!supabaseUrl || !supabaseConfigKey) {
    throw new Error("Supabase authentication is not configured.");
  }
  const result = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: {
      "apikey": supabaseConfigKey,
      "Authorization": `Bearer ${token}`
    }
  });
  if (!result.ok) return null;
  const user = await result.json();
  if (typeof user.id !== "string" || typeof user.email !== "string") return null;
  return {
    id: user.id,
    email: user.email,
    email_confirmed_at: typeof user.email_confirmed_at === "string" ? user.email_confirmed_at : null
  };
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
  if (!supabaseUrl || !serviceRoleKey || !supabaseConfigKey || !ownerEmail) {
    return response({ error: "Family API is not configured." }, 503, responseOrigin);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return response({ error: "Request body must be valid JSON." }, 400, responseOrigin);
  }
  try {
    const authorization = request.headers.get("authorization") || "";
    const tokenMatch = /^Bearer\s+(.+)$/i.exec(authorization);
    if (!tokenMatch) return response({ error: "Sign in to continue." }, 401, responseOrigin);
    const user = await getAuthenticatedUser(tokenMatch[1]);
    if (!user) {
      return response({ error: "Your session is invalid or expired. Please sign in again." }, 401, responseOrigin);
    }
    if (!user.email_confirmed_at) {
      return response({ error: "Confirm your email address before using FamilyLink." }, 403, responseOrigin);
    }
    const email = user.email.trim().toLowerCase();
    const role = email === ownerEmail ? "owner" : "member";
    const members = await adminRequest("family_members?on_conflict=user_id", {
      method: "POST",
      headers: { "Prefer": "resolution=merge-duplicates,return=representation" },
      body: JSON.stringify({
        user_id: user.id,
        email,
        role,
        last_seen_at: new Date().toISOString()
      })
    });
    const member = members[0];

    switch (body.action) {
      case "account_profile":
      case "activity_ping":
        return response({ member }, 200, responseOrigin);
      case "admin_users_list": {
        if (member.role !== "owner") return response({ error: "Owner access is required." }, 403, responseOrigin);
        const allMembers = await adminRequest(
          "family_members?select=user_id,email,role,created_at,last_seen_at&order=last_seen_at.desc"
        );
        return response({ members: allMembers }, 200, responseOrigin);
      }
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
