const crypto=require('node:crypto');
const root=(process.env.SUPABASE_URL?.trim().replace(/\/+$/,'')||'https://dctaofhzhnigxqzzxsta.supabase.co');
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 const fail=(status,message)=>res.status(status).json({message});
 if(!['GET','POST'].includes(req.method))return fail(405,'Expected GET or POST.');
 if(req.headers['sec-fetch-site']==='cross-site')return fail(403,'Cross-site request denied.');
 const secret=process.env.SUPABASE_SECRET_KEY?.trim(),publishable=process.env.SUPABASE_PUBLISHABLE_KEY?.trim();
 const token=/^Bearer\s+([^\s]+)$/i.exec(String(req.headers.authorization||''))?.[1];
 if(!secret||!publishable||!token)return fail(401,'Administrator sign-in is required.');
 const call=(url,options={},key=secret)=>fetch(url,{...options,headers:{apikey:key,...(options.headers||{})},cache:'no-store',signal:AbortSignal.timeout(15000)});
 try{
  const userResponse=await call(root+'/auth/v1/user',{headers:{Authorization:'Bearer '+token}},publishable);
  if(!userResponse.ok)return fail(401,'Administrator session expired. Sign in again.');
  const user=await userResponse.json();
  const profile=await call(root+'/rest/v1/relive_users?select=role&user_id=eq.'+encodeURIComponent(user.id)+'&limit=1',{headers:{Authorization:'Bearer '+token}},publishable);
  const profiles=profile.ok?await profile.json():[];
  if(!Array.isArray(profiles)||profiles[0]?.role!=='admin')return fail(403,'Administrator access is required.');
  if(req.method==='POST'){
   const rows=req.body?.rows;
   if(!Array.isArray(rows)||rows.length>20000||rows.some(row=>!Array.isArray(row)||row.length!==17||row.some(v=>v!==null&&typeof v!=='string'&&typeof v!=='number')))return fail(400,'Invalid commission rows.');
   const batch=crypto.randomUUID(),records=rows.map((row,index)=>({batch_id:batch,row_number:index+1,row_data:row.map(v=>v==null?'':String(v)),imported_by:user.id}));
   for(let i=0;i<records.length;i+=500){const saved=await call(root+'/rest/v1/relive_user_commission_imports',{method:'POST',headers:{'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(records.slice(i,i+500))});if(!saved.ok)return fail(502,'Supabase could not save the commission import. Run the commission import SQL setup and retry.');}
   return res.status(200).json({ok:true,batch_id:batch,count:records.length});
  }
  const latest=await call(root+'/rest/v1/relive_user_commission_imports?select=batch_id,imported_at&order=imported_at.desc&limit=1');
  if(!latest.ok)return fail(502,'Supabase commission import table is not ready. Run the commission import SQL setup.');
  const [head]=await latest.json();if(!head)return res.status(200).json({rows:[]});
  const result=await call(root+'/rest/v1/relive_user_commission_imports?select=row_data&batch_id=eq.'+encodeURIComponent(head.batch_id)+'&order=row_number.asc&limit=20000');
  if(!result.ok)return fail(502,'Could not load the saved commission import.');
  return res.status(200).json({rows:(await result.json()).map(item=>item.row_data)});
 }catch{return fail(502,'Commission import service was interrupted.');}
};
