const assert=require('node:assert/strict')
const field=value=>({value,setCustomValidity(v){this.err=v}})
const fields={Name:field('Guest'),Project:field('<b>demo</b>'),Contact:field('bad')}
let links=[]
const out={append(a){links.push(a)},replaceChildren(){links=[]}}
const form={elements:fields,addEventListener(k,v){this[k]=v},reportValidity:()=>!fields.Contact.err}
global.document={querySelector:s=>s==='#form'?form:out,createElement:()=>({})}
global.window={}
global.FormData=class{constructor(){return Object.entries(fields).map(([k,x])=>[k,x.value])}}
require('../enquiry.js')
const submit=()=>form.onsubmit({preventDefault(){}})
submit()
assert.equal(links.length,0)
fields.Contact.value='';form.input({target:fields.Contact});submit()
assert.equal(links.length,2);assert(links[0].href.includes('%3Cb%3E'));assert(links[1].href.startsWith('mailto:'))
form.reset();assert.equal(links.length,0)
const button={},feedback={}
global.document.getElementById=id=>id==='forget'?button:feedback
global.localStorage={removeItem:k=>assert.equal(k,'of2')}
require('../storage.js');button.onclick();assert(feedback.textContent.includes('cleared'))
console.log('Form and storage unit checks passed')
