const columnNames=["checklist_date", "name", "upline_users", "firm_name", "mobile_number", "whatsapp_number", "email_id", "state", "district", "taluka", "city", "pincode", "full_address", "shop_address", "shop_selfie", "latitude", "longitude", "aadhaar_number", "aadhaar_front", "aadhaar_back", "pan_number", "pan_front", "pan_back", "other_document_details", "other_document_1", "other_document_2", "bank_type", "bank_name", "account_number", "bank_branch_state", "bank_branch", "ifsc_code", "gps_accuracy_m", "gps_captured_at", "consent_confirmed", "saved_at", "submitted_agent_code", "agent_name"], encryptedFields=["mobile_number", "whatsapp_number", "email_id", "full_address", "shop_address", "latitude", "longitude", "aadhaar_number", "pan_number", "other_document_details", "account_number"], photoColumns={"shop": "shop_selfie", "aadhaarFront": "aadhaar_front", "aadhaarBack": "aadhaar_back", "panFront": "pan_front", "panBack": "pan_back", "other1": "other_document_1", "other2": "other_document_2"};
const crypto=require('node:crypto');
const base=(process.env.SUPABASE_URL?.trim().replace(/\/+$/,'') || 'https://dctaofhzhnigxqzzxsta.supabase.co');
const keys=['shop','aadhaarFront','aadhaarBack','panFront','panBack','other1','other2'];
const directory=new Map([["CNTR0027", "SHAHBAZ KHAN"], ["CNTR0070", "SHIVAM CHAUHAN"], ["CNTR0071", "SONI JAISWAL"], ["CNTR0077", "KOMAL KASURDE"], ["CNTR0086", "ARSHI SAYYED"], ["CNTR0090", "SRADDHA MASKAR"], ["CNTR0108", "MOHD AASIF SIDDIQUE"], ["CNTR0114", "UJJWALA YAMKAR"], ["CNTR0118", "MADHURI RATHOD"], ["CNTR0123", "SHWETA BHOSALE"], ["CNTR0129", "DIVYA RAVNANG"], ["CNTR0131", "AKSHAY JADHAV"], ["CNTR0152", "SIDDHODHAN SARKALE"], ["CNTR0158", "ALTAF KHAN"], ["CNTR0165", "SHUBHAM BIDKAR"], ["CNTR0166", "RUTIK UMBARKAR"], ["CNTR0179", "BHUMI CHAUDHARI"], ["CNTR0181", "SUNNY SINGH"], ["CNTR0185", "ANKITA PATIL"], ["CNTR0201", "MOHAMMED TAUSEEF ANSARI"], ["CNTR0205", "AJAY BAKADE"], ["CNTR0213", "DHAMMAPAL SHINDE"], ["CNTR0216", "PRANISH YADAV"], ["CNTR0218", "KRUTIKA CHAVAN"], ["CNTR0225", "SUMIT KADAM"], ["CNTR0244", "ANISH PAWAR"], ["CNTR0245", "ANKIT SHRIVASTAV"], ["CNTR0255", "OMKAR KESKAR"], ["CNTR0258", "PRANAY PANDIT"], ["CNTR0259", "SHARDUL KHEDEKAR"], ["CNTR0260", "ADNAN SHAIKH"], ["CNTR0262", "GANESH JAUNJAL"], ["CNTR0280", "NITESH AMBONKAR"], ["CNTR0288", "SWATI RAMISHTE"], ["CNTR0294", "ROHIT RAUT"], ["CNTR0295", "AKSHAY WAGHMARE"], ["CNTR0300", "SACHIN SAKPAL"], ["CNTR0302", "SNEHA RATHOD"], ["CNTR0307", "SANIYA MUJAWAR"], ["CNTR0310", "MAYURI SHINDE"], ["CNTR0342", "B. SIBANI ."], ["CNTR0347", "ANIKESH PATIL"], ["CNTR0350", "ARAVINDHIRAN NADAR"], ["CNTR0364", "GUDDU THAKUR"], ["CNTR0374", "ASIF ANSARI"], ["CNTR0375", "SHAWEZ AHMAD SIDDIQUI"], ["CNTR0383", "NIKHIL KUMBHAR"], ["CNTR0393", "SANDEEP YADAV"], ["CNTR0423", "MAMTA KUMARI"], ["CNTR0427", "AMAN KUMAR"], ["CNTR0432", "EKTA UPADHYAY"], ["CNTR0434", "RASIK CHORAT"], ["CNTR0436", "ASHISH KHANDAGALE"], ["CNTR0437", "UDAY GAUTAM"], ["CNTR0442", "MANTASHA MALLICK"], ["CNTR0445", "ZOHRA SHAIKH"], ["CNTR0446", "AKSHAY KAMTHE"], ["CNTR0458", "RAJNEESH KANOJIYA"], ["CNTR0465", "SAIYED AHMED ALI"], ["CNTR0471", "MOHAMMAD SHAMEEM"], ["CNTR0474", "PARSHURAM GUNAKI"], ["CNTR0477", "DINESH ISAPURE"], ["CNTR0481", "PRAFUL BAMB"], ["CNTR0484", "SOMNATH GAIKWAD"], ["CNTR0487", "YOGESH SUTAR"], ["CNTR0505", "SAPNA SINGH"], ["CNTR0506", "ABDUL SALAM SHAIKH"], ["CNTR0507", "KHUSHI GUNJAL"], ["CNTR0515", "SONIYA RANI"], ["CNTR0517", "REVATA SHIRSAT"], ["CNTR0520", "ABDUL RAHIM KHINDIMANI"], ["CNTR0522", "PRITI MHATRE"], ["CNTR0525", "ADESH SAKPAL"], ["CNTR0526", "ZOHER SAYYED"], ["CNTR0530", "RUPALI RANAVARE"], ["CNTR0533", "RADHIKA AMBURE"], ["CNTR0535", "SURESH YADAV"], ["CNTR0536", "MD SOFIYAN KHAN"], ["CNTR0545", "NARAYAN WARANG"], ["CNTR0546", "SUBHASH VISHWAKARMA"], ["CNTR0547", "BABU DHOTRE"], ["CNTR0549", "RUSHIKESH MAKODE"], ["CNTR0550", "RUSHIKESH AMBAVALE"], ["CNTR0556", "SATISH JADHAV"], ["CNTR0558", "TUSHAR NAIR"], ["CNTR0559", "GARGIE THANEKAR"], ["CNTR0560", "ADITYA JADHAV"], ["CNTR0561", "AJAY SHINDE"], ["CNTR0564", "MOHAMMAD ALI SAYYED"], ["CNTR0565", "AJIT MUDALIAR"], ["CNTR0566", "MOHD KAIF MOHD JAMEEL"], ["CNTR0575", "SONALI NAIK"], ["CNTR0576", "SADIYA MOHAMMED SAYED"], ["CNTR0579", "NILESH KAMBIRE"], ["CNTR0580", "GANESH NANDOSKAR"], ["CNTR0586", "ANKUSH RANGU"], ["CNTR0587", "AJAY BALASAHEB SASANE"], ["CNTR0588", "RAHUL KAMBLE"], ["CNTR0590", "ANAMTA KHAN"], ["CNTR0592", "SHADAB TAMBOLI"], ["CNTR0593", "DHANSHREE ROKADE"], ["CNTR0599", "KISAN KOLAMBE"], ["CNTR0603", "ROHINI GUPTA"], ["CNTR0608", "PRIYANKA PATIL"], ["CNTR0609", "SNEHA JADHAV"], ["CNTR0610", "PRIYANKA DHAVALE"], ["CNTR0611", "RITESH NAVGHANE"], ["CNTR0612", "SHUBHAM JOGDANKAR"], ["CNTR0613", "SAHIL SHAIKH"], ["CNTR0617", "ROSHNI SALUNKHE"], ["CNTR0620", "TAUSIF SHAIKH"], ["CNTR0621", "SUMIT KHARAT"], ["CNTR0623", "PRANALI CHIKANE"], ["CNTR0627", "JAGDISH CHAUHAN"], ["CNTR0630", "AFREEN KHAN"], ["CNTR0631", "BHAGYASHREE MORE"], ["CNTR0632", "NIRJALA SALUNKHE"], ["CNTR0633", "SHITAL VERMA"], ["CNTR0637", "MD SHAHID ANSARI"], ["CNTR0638", "ABDUL SHAIKH"], ["CNTR0641", "HIMANSHU GUPTA"], ["CNTR0642", "KAJAL SAKET"], ["CNTR0643", "MANSI JAISWAL"], ["CNTR0644", "SWATI WAGHMARE"], ["CNTR0646", "SADIYA SHAIKH"], ["CNTR0651", "MUSKAN SHAIKH"], ["CNTR0653", "SAYALI ANKUSH"], ["CNTR0655", "MOHD FAZAL ANSARI"], ["CNTR0657", "AKASH YADAV"], ["CNTR0661", "KRUSHNA SHID"], ["CNTR0662", "SHRIYANKA PRAJAPATI"], ["CNTR0667", "PRAJWAL BAGUL"], ["CNTR0668", "CHANDNI SHAIKH"], ["CNTR0669", "HARSHALI BHOSALE"], ["CNTR0672", "MANOJ BHUMKAR"], ["CNTR0674", "AFSAR ANSARI"], ["CNTR0680", "RUSHIKESH JADHAV"], ["CNTR0683", "PRAGATI CHAVAN"], ["CNTR0684", "ADITI PATTEBAHADUR"], ["CNTR0685", "ANUSHKA SHEDGE"], ["CNTR0686", "ASMITA SHIGVAN"], ["CNTR0688", "ANISHA DANDKAR"], ["CNTR0691", "YASH MORE"], ["CNTR0692", "ABDULLAH SULTAN"], ["CNTR0695", "MD ALI"], ["CNTR0697", "ABDUL MANNAN"], ["CNTR0701", "SONU JHA"], ["CNTR0702", "AAKASH VALMIKI"], ["CNTR0707", "ANCHAL RAJAK"], ["CNTR0708", "ZUBIYA SHAIKH"], ["CNTR0709", "SHAIKH MASIRA"], ["CNTR0710", "SHEHNAZ SHAIKH"], ["CNTR0712", "RISHAV SHRIVATSAVA"], ["CNTR0716", "NAGMA KHAN"], ["CNTR0717", "SALMAN KHAN"], ["CNTR0720", "SHAHNAZ KHATOON"], ["CNTR0721", "ISMAIL SHAIKH"], ["CNTR0725", "RUMI KHAN"], ["CNTR0727", "ALTAMASH MUJAWAR"], ["CNTR0728", "ALIASGAR SHAIKH"], ["CNTR0730", "KIRTI KADAM"], ["CNTR0734", "YASER SHAIKH"], ["CNTR0736", "SAIF ANSARI"], ["CNTR0742", "SAMIKSHA PATIL"], ["CNTR0746", "KAPIL GHAG"], ["CNTR0748", "ADITYA LANJEKAR"], ["CNTR0752", "SUNITA RAJBHAR"], ["CNTR0757", "SHILPA KONDHALKAR"], ["CNTR0758", "NIKITA SHIRKE"], ["CNTR0759", "SWARA KUDEKAR"], ["CNTR0760", "SAMATA KADAM"], ["CNTR0761", "SRINIVASAN PANDIYAN"], ["CNTR0762", "ASHISH YADAV"], ["CNTR0763", "SHIVRAJ KATTIMANI"], ["CNTR0764", "SONALI KORBAN"], ["CNTR0766", "RAHUL UGHADE"], ["CNTR0767", "MOHAMMAD SHAIKH"], ["CNTR0768", "MUKABIR SHAIKH"], ["CNTR0774", "NUZHAT SHAIKH"], ["CNTR0775", "RAJ PANDEY"], ["CNTR0777", "PRANAYA GHANSARAWAD"], ["CNTR0778", "SHRAVANI JADHAV"], ["CNTR0780", "ROMIE SHAIKH"], ["CNTR0782", "NASIR PATHAN"], ["CNTR0783", "MOHAMMAD SHAIKH"], ["CNTR0784", "NAGESH RAMESH"], ["CNTR0785", "VINAY KHANDERAO"], ["CNTR0787", "RAHUL SADAMATE"], ["CNTR0788", "AKASH BONAGIRI"], ["CNTR0789", "ANSHIKA SAROJ"], ["MTL0118", "SHUBHAM MASKE"], ["MTL0149", "ADARSH BHORE"], ["MTL0201", "AMIT SALUNKHE"], ["MTL0216", "DARSHAN KADAM"], ["MTL0222", "HARSHADHA PAWAR"], ["MTL0237", "PRIYANKA PANDHARE"], ["MTL0290", "SHAHBAZ NAZEER"], ["MTL0300", "ASMA PAKHAD"], ["MTL0301", "SUNIL INGOLE"], ["MTL0302", "RADHIKA GOUD"], ["MTL0303", "NANDANI RAJAK"], ["MTL0307", "KAJAL PRASAD"], ["MTL0310", "RAJANI KUMARI MAURYA"], ["MTL0312", "PRATHMESH ADAVALE"], ["MTL0318", "VAIBHAV NALAVADE"], ["MTL0319", "SAMPAT SALVE"], ["MTL0323", "AKASH HIVALE"], ["MTL0326", "GAURI AYARE"], ["MTL0327", "PRASHIK DABHADE"], ["MTL0329", "AMIRUL ISLAM"], ["MTL0334", "VIKAS PARAB"], ["MTL0335", "DIBYAJYOTI KASHYAP"], ["MTL0337", "SANKET SAWANT"], ["MTL0339", "RUTIK CHAUDHARI"], ["MTL0341", "UMESH SALUNKHE"], ["MTL0350", "GIRISH BHARDA"], ["MTL0352", "AHILYA FAND"], ["MTL0356", "ROHIT SARKAR"], ["TICG011", "AKSHADA DOKE"], ["TICG031", "MUDASSAR SHAIKH"], ["TICG033", "JEROME RAJESH"], ["TICG038", "KRUTIKA ARUNDUTHOYAR"], ["TICG042", "DAULAT RAVI TUPERE"], ["TICG045", "PRATIKSHA SATVE"], ["UJ0001", "ARVIND SINGH"], ["UJ0010", "SARVESH TIWARI"], ["UJ0018", "ROHIT DWIVEDI"], ["UJ0021", "RAJESH PRAJAPATI"], ["UJ0027", "RAHUL GUPTA"], ["UJ0032", "KAUSAL MISHRA"], ["UJ0052", "SANDEEP KUMAR"], ["UJ0053", "VINAY MISHRA"], ["UJ0054", "BALVANT SINGH"], ["UJ0055", "SHIVENDRA PANDEY"]]);
const chunk=4194304;
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 const fail=(status=400,message='Submission validation failed.')=>res.status(status).json({ok:false,message});
 if(req.method!=='POST')return fail(405);
 if(req.headers['sec-fetch-site']==='cross-site')return fail(403);
 if(base!=='https://dctaofhzhnigxqzzxsta.supabase.co')return fail(503,'Administrator must check Vercel Production environment variables and redeploy.');
 const secret=process.env.SUPABASE_SECRET_KEY?.trim();
 if(!secret?.startsWith('sb_secret_'))return fail(503,'Administrator must check Vercel Production environment variables and redeploy.');
 if(req.query.lookup==='1'){
  if(!/^application\/json\b/i.test(req.headers['content-type']||''))return fail(415);
  const code=req.body?.code;
  if(typeof code!=='string'||!directory.has(code))return fail(422,'Employee code not found.');
  return res.json({code,name:directory.get(code)});
 }
 const {id,key,part}=req.query;
 if(typeof id!=='string'||!/^[a-f0-9]{32}$/.test(id))return fail();
 const headers={apikey:secret};
 const receipt=(k,i,n)=>crypto.createHmac('sha256',secret).update(['relive-v1',id,k,i,n].join('/')).digest('hex');
 const call=(path,opts)=>fetch(base+path,{...opts,signal:AbortSignal.timeout(20000)});
 try{
 if(key!==undefined){
  const bytes=req.body;
  if(!keys.includes(key)||typeof part!=='string'||!(/^[0-5]$/).test(part)||!Buffer.isBuffer(bytes)||!bytes.length||bytes.length>chunk)return fail();
  const path='relive-encrypted/public/'+id+'/'+key+'/'+part+'.bin';
  const r=await call('/storage/v1/object/'+path,{method:'POST',headers:{...headers,'Content-Type':'application/octet-stream','x-upsert':'false'},body:bytes});
  if(!r.ok){
   if(![400,409].includes(r.status))return fail(502,'Storage upload failed. Check the private bucket and server key. Storage HTTP '+r.status);
   if(r.status===400&&!/duplicate|already exists/i.test(await r.text()))return fail(502,'Storage rejected the photo. Check the relive-encrypted bucket and size limit.');
   const prior=await call('/storage/v1/object/authenticated/'+path,{headers});
   if(!prior.ok||!bytes.equals(Buffer.from(await prior.arrayBuffer())))return fail(409);
  }
  return res.json({receipt:receipt(key,part,bytes.length)});
 }
 const b=req.body;
 const valid=(s,max)=>typeof s==='string'&&s.length>=16&&s.length<=max&&s.length%4===0&&/^[A-Za-z0-9+/]+={0,2}$/.test(s);
 if(!b||!valid(b.wrapped_key,1024)||!valid(b.record_iv,16)||!valid(b.record_cipher,262144)||!Array.isArray(b.attachments)||b.attachments.length>7)return fail();
 const attachments=[];
 for(const p of b.attachments){
  if(!p||!keys.includes(p.key)||attachments.some(a=>a.key===p.key)||!Number.isInteger(p.bytes)||p.bytes<29||p.bytes>20*1024*1024+28||!Array.isArray(p.receipts))return fail();
  const parts=Math.ceil(p.bytes/chunk);
  for(let i=0;i<parts;i++)if(p.receipts[i]!==receipt(p.key,i,Math.min(chunk,p.bytes-i*chunk)))return fail();
  attachments.push({key:p.key,bytes:p.bytes,parts});
 }
 if(keys.slice(0,5).some(k=>!attachments.some(a=>a.key===k)))return fail();
 const row={id,vault:'7753d641f0deeb027bf0253a4ebd8b31',owner_id:null,agent_code:null,wrapped_key:b.wrapped_key,record_iv:b.record_iv,record_cipher:b.record_cipher,attachments};
 if(!b.columns||typeof b.columns!=='object'||b.columns.consent_confirmed!==true)return fail();
 const code=b.columns.submitted_agent_code;
 if(code!==null&&code!==undefined&&(!directory.has(code)||directory.get(code)!==b.columns.agent_name))return fail(422,'Employee code or name changed. Retry Employee Lookup.');
 row.agent_code=code||null;
 const files=Object.entries(photoColumns);
 for(const k of columnNames){
  const file=files.find(([,name])=>name===k);
  if(file){row[k]=attachments.some(p=>p.key===file[0])?'public/'+id+'/'+file[0]+'/':null;continue;}
  const v=b.columns[k];
  if(k==='consent_confirmed'){row[k]=true;continue;}
  if(v===null&&['gps_accuracy_m','gps_captured_at','other_document_details','submitted_agent_code','agent_name'].includes(k)){row[k]=null;continue;}
  if(typeof v!=='string'||!v.trim()||v.length>16384||v.includes('\0'))return fail(400,'Check the required field '+k+'.');
  if(encryptedFields.includes(k)){
   const parts=v.split('.');
   if(parts.length!==2||!valid(parts[0],16)||!valid(parts[1],16384))return fail();
  }
  if(k==='checklist_date'&&!/^\d{4}-\d{2}-\d{2}$/.test(v))return fail();
  if(k==='saved_at'&&!Number.isFinite(Date.parse(v)))return fail();
  row[k]=v;
 }
 const r=await call('/rest/v1/relive_submissions',{method:'POST',headers:{...headers,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(row)});
 if(!r.ok&&r.status!==409){
  const problem=await r.json().catch(()=>({}));
  const code=/^[A-Z0-9]{4,12}$/.test(problem.code||'')?problem.code:String(r.status);
  const hint=['PGRST204','42703','23502'].includes(code)?'Run the supplied column repair in Supabase.':([401,403].includes(r.status)?'Check the server key and database permissions.':'Ask the administrator to check the database.');
  return fail(502,'Database rejected the entry ('+code+'). '+hint);
 }
 const check=await call('/rest/v1/relive_submissions?id=eq.'+id+'&owner_id=is.null&select=id,vault,wrapped_key,record_iv,record_cipher,created_at',{headers,cache:'no-store'});
 const match=check.ok&&(await check.json())[0];
 if(!match||match.id!==id||match.vault!==row.vault||match.record_cipher!==row.record_cipher||match.wrapped_key!==row.wrapped_key||match.record_iv!==row.record_iv)return fail(502,'Database readback failed. Retry this same entry.');
 return res.json({ok:true,verified:true,id});
 }catch{return fail(502,'Server connection interrupted. Retry the same entry.')}
};
