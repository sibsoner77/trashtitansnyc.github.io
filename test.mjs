import assert from 'node:assert/strict'
import {onRequestPost} from './functions/api/intake.js'
const origin='https://example.org'
let sent=[]
globalThis.fetch=async (_,options)=>{sent.push(JSON.parse(options.body));return {ok:true}}
const env={INBOX:process.env.INBOX||'test@example.org',SENDER:'test@example.org',RESEND_API_KEY:'test'}
const post=async (fields,e=env)=> (await onRequestPost({env:e,request:new Request(origin+'/api/intake',{method:'POST',headers:{origin},body:new URLSearchParams({name:'Test',email:'test@example.org',...fields})})})).status
const job={kind:'customer',zip:'11354',service:'House cleaning',details:'Test',when:'Saturday'}
assert.equal(await post(job),200)
assert.equal(await post({kind:'provider',business:'Test',services:'Cleaning',coverage:'11354'}),200)
assert.equal(await post({...job,zip:'bad'}),400)
assert.equal(await post(job,{}),503)
assert.equal(sent.length,2)
assert(sent.every(s=>s.to===env.INBOX))
console.log('Both forms routed to configured test inbox. No mail sent.')
