import {mkdirSync,writeFileSync,readFileSync,cpSync} from 'node:fs'
const pages=JSON.parse(readFileSync('pages.json'))
const nav='<a class="logo" href="/">HomeService <b>Titans</b></a><nav><a href="/service-areas/">Service areas</a><a href="/about-2/">About</a><a href="/join-our-network/">For providers</a><a class="cta" href="/request-a-quote/">Request a quote</a></nav>'
const services=['Junk removal','House cleaning','Moving labor']
const paths=[]
for(const {id,title,slug,content,description} of pages){
 const path=id===4?'/':(id===23||id===24?'/service-areas/':'/')+slug+'/'
 paths.push(path)
 const pro=id===6
 const fields=pro?['business','services','coverage','credentials','name','email','phone']:['zip','service','when','details','name','email','phone']
 let i=0
 let html=content.replaceAll('https://valiant-goatee-moon.wpcomstaging.com','')
 .replace(/<!-- wp:jetpack\/contact-form .*?-->/,'<form method="post" action="/api/intake" id="intake"><input type="hidden" name="kind" value="'+(pro?'provider':'customer')+'">')
 .replace(/<!-- wp:jetpack\/field-(\w+) (.*?) \/-->/g,(_,type,json)=>{
  const {label,required}=JSON.parse(json),name=fields[i++]
  const attrs=' name="'+name+'" '+(required?'required':'')
  return '<label>'+(name==='service'?'Service needed':label)+(name==='service'?'<select'+attrs+'><option value="">Choose a service</option>'+services.map(x=>'<option>'+x+'</option>').join('')+'</select>':type==='textarea'?'<textarea maxlength="1800" rows="4"'+attrs+'></textarea>':'<input maxlength="250" type="'+(name==='email'?'email':name==='phone'?'tel':'text')+'"'+attrs+(name==='zip'?' inputmode="numeric" pattern="[0-9]{5}" autocomplete="postal-code"':'')+'>')+'</label>'
 }).replace('<!-- /wp:jetpack/contact-form -->','<output role="status"></output></form><script src="/form.js" defer></script>').replace(/<!--.*?-->/gs,'').replace(/ style="[^"]*"/g,'')
 if(id===4)html=html.replace('<h2 class="wp-block-heading">','<h1>').replace('</h2>','</h1>').replace(/<div class="wp-block-buttons">.*?<\/div>\s*<\/div>/s,'<form class="quick" action="/request-a-quote/"><input aria-label="Job ZIP code" placeholder="Job ZIP code" name="zip" inputmode="numeric" required pattern="[0-9]{5}" maxlength="5"><button>Request a quote →</button></form>')
 else html='<h1>'+title+'</h1>'+html
 if(i&&i!==7)throw Error('Unexpected fields')
 mkdirSync('dist'+path,{recursive:true})
 writeFileSync('dist'+path+'index.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+(id===4?'Junk removal, cleaning &amp; moving labor in NYC':title)+' | HomeService Titans</title><meta name="description" content="'+(description||title)+'"><link rel="stylesheet" href="/style.css"><body><header>'+nav+'</header><main>'+html+'</main><footer>'+nav+'<p>Independent providers confirm price and availability. Never send payment information through these forms.</p></footer></body></html>')
}
for(const file of ['style.css','form.js','_headers'])cpSync(file,'dist/'+file)
if(process.env.SITE_URL){
 const root=new URL(process.env.SITE_URL).origin
 writeFileSync('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>'+root+p+'</loc></url>').join('')+'</urlset>')
 writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+root+'/sitemap.xml')
}else writeFileSync('dist/robots.txt','User-agent: *\nDisallow: /')
