create table if not exists public.relive_user_commission_imports(
 batch_id uuid not null,
 row_number integer not null check(row_number>0),
 row_data jsonb not null check(jsonb_typeof(row_data)='array' and jsonb_array_length(row_data)=14),
 imported_by uuid not null references auth.users(id),
 imported_at timestamptz not null default now(),
 primary key(batch_id,row_number)
);
alter table public.relive_user_commission_imports enable row level security;
revoke all on public.relive_user_commission_imports from public,anon,authenticated;
grant select,insert on public.relive_user_commission_imports to service_role;
