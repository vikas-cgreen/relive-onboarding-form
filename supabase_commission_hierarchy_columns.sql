alter table public.relive_user_commission_imports
  drop constraint if exists relive_user_commission_imports_row_data_check;

update public.relive_user_commission_imports
set row_data = row_data || '["NA","NA"]'::jsonb
where jsonb_typeof(row_data) = 'array' and jsonb_array_length(row_data) = 14;

alter table public.relive_user_commission_imports
  add constraint relive_user_commission_imports_row_data_check
  check (jsonb_typeof(row_data) = 'array' and jsonb_array_length(row_data) = 16);
