// Cloudflare Pages Function. Keep both configuration values outside Git.
export async function onRequestPost({request,env}){
 const result=status=>Response.json({ok:status===200},{status})
 if(request.headers.get('origin')!==new URL(request.url).origin)return result(403)
 if(Number(request.headers.get('content-length'))>24000)return result(413)
 let data
 try{data=await request.formData()}catch{return result(400)}
 const kind=data.get('kind')
 if(!['customer','provider'].includes(kind))return result(400)
 const customer=kind==='customer'
 const names=customer?['zip','service','when','details']:['business','services','coverage','credentials']
 names.push('name','email','phone')
 const values={}
 for(const k of names){
  const value=data.get(k)??''
  if(typeof value!=='string'||value.length>1800||(!value.trim()&&!['phone','credentials'].includes(k)))return result(400)
  values[k]=value.trim()
 }
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))return result(400)
 if(customer&&(!/^\d{5}$/.test(values.zip)||!['Junk removal','House cleaning','Moving labor'].includes(values.service)))return result(400)
 if(!env.INBOX||!env.RESEND_API_KEY||!env.SENDER)return result(503)
 try{
  const sent=await fetch("https://api.resend.com/emails",{method:"POST",headers:{"Authorization":"Bearer "+env.RESEND_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({to:env.INBOX,from:env.SENDER,subject:customer?'HomeService Titans | Booking request':'HomeService Titans | Provider application',text:names.map(k=>k.toUpperCase()+' — '+values[k]).join('\n\n')})})
  if(!sent.ok)return result(502)
  return result(200)
 }catch{return result(502)}
}
