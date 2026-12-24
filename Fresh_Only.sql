-- Run once as project owner. Existing names cause rollback. Never drop existing data to rerun.
begin;
create table public.relive_users(
 user_id uuid primary key references auth.users(id),
 agent_code text unique not null check(agent_code ~ '^[A-Z0-9]{1,40}$'),
 agent_name text not null, role text not null check(role in ('admin','agent'))
);
create table public.relive_submissions(
 id text primary key check(id ~ '^[a-f0-9]{32}$'),
 vault text not null check(vault='7753d641f0deeb027bf0253a4ebd8b31'),
 owner_id uuid references auth.users(id), agent_code text,
 wrapped_key text not null, record_iv text not null, record_cipher text not null,
 attachments jsonb not null check(jsonb_typeof(attachments)='array'),
 created_at timestamptz not null default now()
);
create index on public.relive_submissions(owner_id);
create schema relive_private;
revoke all on schema relive_private from public,anon,authenticated;
create table relive_private.codes(uid uuid primary key references public.relive_users on delete cascade,digest bytea not null,expires timestamptz not null);
create function relive_private.issue(p_code text) returns text language plpgsql set search_path='' as $$
declare token text:=upper(replace(gen_random_uuid()::text,'-','')); target uuid;
begin
 select user_id into strict target from public.relive_users where agent_code=p_code;
 insert into relive_private.codes values(target,sha256(convert_to(token,'UTF8')),now()+interval '30 minutes')
 on conflict(uid) do update set digest=excluded.digest,expires=excluded.expires;
 return token;
end $$;
create function public.relive_claim(p_code text,p_token text) returns table(uid uuid,login_email text)
 language sql security definer set search_path='' as $$
 delete from relive_private.codes c using public.relive_users u,auth.users a
 where u.user_id=c.uid and a.id=c.uid and u.agent_code=p_code and c.expires>now()
 and a.email_confirmed_at is not null and c.digest=sha256(convert_to(p_token,'UTF8'))
 returning c.uid,a.email::text;
$$;
revoke all on function public.relive_claim(text,text) from public,anon,authenticated;
grant execute on function public.relive_claim(text,text) to service_role;
create function relive_private.is_admin() returns boolean language sql stable security definer set search_path='' as $$
 select exists(select from public.relive_users where user_id=auth.uid() and role='admin');
$$;
grant usage on schema relive_private to authenticated;
revoke all on function relive_private.issue(text) from public,anon,authenticated;
revoke all on relive_private.codes from public,anon,authenticated;
grant execute on function relive_private.is_admin() to authenticated;
alter table public.relive_users enable row level security;
alter table public.relive_submissions enable row level security;
revoke all on public.relive_users,public.relive_submissions from public,anon,authenticated;
grant select on public.relive_users,public.relive_submissions to authenticated;
grant insert(id,vault,owner_id,agent_code,wrapped_key,record_iv,record_cipher,attachments),delete on public.relive_submissions to authenticated;
create policy profiles on public.relive_users for select to authenticated using(user_id=auth.uid() or relive_private.is_admin());
create policy read_entries on public.relive_submissions for select to authenticated using(relive_private.is_admin() or (owner_id=auth.uid() and exists(select from public.relive_users where user_id=auth.uid())));
create policy submit on public.relive_submissions for insert to authenticated with check(owner_id=auth.uid() and
 (relive_private.is_admin() or exists(select from public.relive_users u where u.user_id=auth.uid() and u.agent_code=relive_submissions.agent_code)));
create policy remove_entries on public.relive_submissions for delete to authenticated using(relive_private.is_admin());
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('relive-encrypted','relive-encrypted',false,4194304,array['application/octet-stream']);
create policy relive_upload on storage.objects for insert to authenticated with check(bucket_id='relive-encrypted' and (storage.foldername(name))[1]=auth.uid()::text and exists(select from public.relive_users where user_id=auth.uid()));
create policy relive_read on storage.objects for select to authenticated using(bucket_id='relive-encrypted' and (relive_private.is_admin() or ((storage.foldername(name))[1]=auth.uid()::text and exists(select from public.relive_users where user_id=auth.uid()))));
create policy relive_remove on storage.objects for delete to authenticated using(bucket_id='relive-encrypted' and relive_private.is_admin());
grant select,insert on public.relive_submissions to service_role;
commit;
