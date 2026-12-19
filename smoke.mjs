import assert from 'node:assert/strict'
let id=0
async function post(method,params){
 const resp=await fetch('https://justforchat.com/tools/mcp',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json, text/event-stream'},body:JSON.stringify({jsonrpc:'2.0',id:++id,method,params}),signal:AbortSignal.timeout(25000)})
 assert(resp.ok,'HTTP '+resp.status)
 const {result}=await resp.json()
 assert(result&&!result.isError,method)
 return result
}
const tool=(name,args)=>post('tools/call',{name,arguments:args})
const hello=await post('initialize',{protocolVersion:'2025-11-25',capabilities:{},clientInfo:{name:'jfc-smoke',version:'1.0.0'}})
assert(hello.capabilities.tools)
assert.equal((await post('tools/list',{})).tools.length,4)
const x=await tool('generate_oc',{locale:'en',brief:'Medieval vampire in a marriage of convenience.'})
const {card,locale}=x.structuredContent
const {name,line,replies}=(await tool('revise_oc',{locale,card,change:'opening'})).structuredContent.card
assert.notEqual(card.line,line)
assert.equal((await tool('start_chat',{locale,name,line,replies})).structuredContent.messages[0].text,line)
assert.equal((await tool('get_chat_example',{locale:'ko',scenario:'door'})).structuredContent.messages.length,6)
console.log('PASS',x.content[1].text)
