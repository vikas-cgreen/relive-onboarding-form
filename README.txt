RELIVE | v54 workflow, release v57
PRIVATE DEPLOYMENT PACKAGE. Do not circulate this ZIP or publish the source repository. The server function contains 234 employee codes and names supplied in the original v54 file. Share only the deployed HTTPS URL.

1. Existing Supabase project
Keep your existing project and original All Details vault password. If the earlier 38-column setup is complete, no SQL changes are needed. Otherwise run Repair_Columns.txt in Supabase SQL Editor and confirm 38. Only for a completely new installation run Fresh_Only.sql first, then Repair_Columns.txt. Do not drop existing tables.

2. Vercel
Extract the ZIP. Use deploy/ as the root with index.html and api/ together. Set the three environment variables from .env in Vercel Production. The URL and publishable key are supplied. Enter a replacement sb_secret_ key directly in Vercel as the sensitive SUPABASE_SECRET_KEY. Retire any previously shared secrets and rotate the database password. Never place the secret in HTML or serve .env. Redeploy. Confirm CENTRAL SAVE · v57 on the production HTTPS URL. Opening index.html as an attachment cannot reach the API. Use rate limits for lookup and uploads. Allow multiple requests per submission including photo chunks.

3. Agents
Enter Employee Code. The name fills online and cannot be edited. Check the name before entering details. New Entry keeps the code. Clear saved Employee Code when switching users. This is a directory lookup, not identity authentication. Anyone with a valid code can see its name and submit. No agent login or OTP. Use managed devices because an encrypted local backup is attempted after central confirmation. Device backups are separate from the central Excel report. Local backup failure does not undo a verified central save.

4. Admin
Keep your current administrator account. For first-time admin setup only create a confirmed email user in Supabase Authentication. Use the real UUID below in SQL Editor.
insert into public.relive_users(user_id,agent_code,agent_name,role) values ('REPLACE_UUID','ADMIN01','Administrator','admin');
For each new admin device run the following with the registered administrator code.
select relive_private.issue('ADMIN01');
Use the result within 30 minutes under Administrator sign-in. Admin Review allows reviewing sections in any order. To download data unlock All Details with the existing separate vault password. Select Download All Merchants (Excel). One row per saved checklist across all pages in this vault. Repeat submissions remain separate. 38 fields plus receipt ID and server timestamp in IST. Photos are filenames in this export. Use Excel with photos or ZIP for images. Store decrypted exports securely. Sign out after use.

5. Test first
Use dummy data and photos. Verify Saved successfully and the receipt ID. Find that receipt in All Details, check photos and Excel. If a save is unconfirmed, leave the page open and retry unchanged. Contact the administrator if the vault password is unavailable. Do not collect real documents until the admin can open the test submission.
