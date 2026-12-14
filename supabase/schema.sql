create table if not exists public.family_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'member' check (role in ('owner', 'member')),
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);

create table if not exists public.family_chat_messages (
  id bigint generated always as identity primary key,
  sender text not null check (char_length(sender) between 1 and 80),
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);

create table if not exists public.family_scheduled_messages (
  id text primary key,
  body text not null check (char_length(body) between 1 and 1000),
  recipient text,
  scheduled_for timestamptz not null,
  status text not null default 'pending_provider_setup'
    check (status in ('pending_provider_setup', 'ready', 'sent', 'failed')),
  created_at timestamptz not null default now()
);

create table if not exists public.family_api_rate_limits (
  ip_hash text primary key,
  failures integer not null default 0,
  window_started_at timestamptz not null default now(),
  blocked_until timestamptz
);

alter table public.family_members enable row level security;
alter table public.family_chat_messages enable row level security;
alter table public.family_scheduled_messages enable row level security;
alter table public.family_api_rate_limits enable row level security;

revoke all on public.family_members from anon, authenticated;
revoke all on public.family_chat_messages from anon, authenticated;
revoke all on public.family_scheduled_messages from anon, authenticated;
revoke all on public.family_api_rate_limits from anon, authenticated;
grant select, insert, update on public.family_members to service_role;
grant select, insert on public.family_chat_messages to service_role;
grant select, insert, update, delete on public.family_scheduled_messages to service_role;
grant select, insert, update on public.family_api_rate_limits to service_role;
grant usage, select on sequence public.family_chat_messages_id_seq to service_role;

create or replace function public.is_family_ip_blocked(p_ip_hash text)
returns boolean
language sql
security definer
set search_path = public, pg_temp
as $$
  select coalesce((
    select blocked_until > now()
    from public.family_api_rate_limits
    where ip_hash = p_ip_hash
  ), false);
$$;

create or replace function public.record_family_passcode_failure(p_ip_hash text)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  current_failures integer;
  current_window timestamptz;
  next_failures integer;
begin
  insert into public.family_api_rate_limits (ip_hash)
  values (p_ip_hash)
  on conflict (ip_hash) do nothing;

  select failures, window_started_at
    into current_failures, current_window
    from public.family_api_rate_limits
    where ip_hash = p_ip_hash
    for update;

  if current_window < now() - interval '15 minutes' then
    next_failures := 1;
    update public.family_api_rate_limits
      set failures = next_failures, window_started_at = now(), blocked_until = null
      where ip_hash = p_ip_hash;
  else
    next_failures := current_failures + 1;
    update public.family_api_rate_limits
      set failures = next_failures,
          blocked_until = case when next_failures >= 10 then now() + interval '30 minutes' else blocked_until end
      where ip_hash = p_ip_hash;
  end if;
end;
$$;

revoke all on function public.is_family_ip_blocked(text) from public, anon, authenticated;
revoke all on function public.record_family_passcode_failure(text) from public, anon, authenticated;
grant execute on function public.is_family_ip_blocked(text) to service_role;
grant execute on function public.record_family_passcode_failure(text) to service_role;

insert into public.family_scheduled_messages (id, body, scheduled_for, status)
values
  (
    'christmas-2026',
    'merry christmas to my beloved family! may this beautiful day bring us happiness,peace,love and blessings. i wish u all wonderful christmas',
    '2026-12-25 09:00:00+03',
    'pending_provider_setup'
  ),
  (
    'new-year-2027',
    'happy new year, huu mwaka uwe wa mibaraka kwetu sisi kama wana familia',
    '2027-01-01 09:00:00+03',
    'pending_provider_setup'
  )
on conflict (id) do update
set body = excluded.body,
    scheduled_for = excluded.scheduled_for;
