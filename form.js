const form=document.querySelector('#intake'),zip=new URLSearchParams(location.search).get('zip')
if(form.elements.zip&&/^\d{5}$/.test(zip))form.elements.zip.value=zip
form.onsubmit=async e=>{
 e.preventDefault()
 const out=form.querySelector('output'),button=form.querySelector('button')
 button.disabled=true
 out.textContent='Sending…'
 try{
  const res=await fetch(form.action,{method:'POST',body:new FormData(form)})
  if(!res.ok||!(await res.json()).ok)throw Error()
  form.reset()
  out.textContent='Received. We will follow up by email. No booking or charge has been made.'
 }catch{
  out.textContent='We could not confirm receipt. Please check your details and try again later.'
  button.disabled=false
 }
}
