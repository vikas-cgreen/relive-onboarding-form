alter table public.relive_user_commission_imports
  drop constraint if exists relive_user_commission_imports_row_data_check;

-- Prior rows had 14 source values followed by Super Distributor and Distributor.
-- Keep the old User Name under Agent, and add NA for the new CSP field.
update public.relive_user_commission_imports
set row_data = jsonb_build_array(
  row_data->0, row_data->1, row_data->14, row_data->15,
  'NA', row_data->2, row_data->3, row_data->4, row_data->5,
  row_data->6, row_data->7, row_data->8, row_data->9,
  row_data->10, row_data->11, row_data->12, row_data->13
)
where jsonb_typeof(row_data) = 'array' and jsonb_array_length(row_data) = 16;

alter table public.relive_user_commission_imports
  add constraint relive_user_commission_imports_row_data_check
  check (jsonb_typeof(row_data) = 'array' and jsonb_array_length(row_data) = 17);
