const assert=require('node:assert/strict')
const elements={}
global.document={getElementById:id=>elements[id]??={replaceChildren(){}}}
global.Option=class{}
global.localStorage={}
global.prompt=()=> 'Test'
Object.defineProperty(global,'navigator',{value:{geolocation:{watchPosition(fn){fn({coords:{latitude:43,longitude:-80,accuracy:4},timestamp:1000});return 1},clearWatch(){}}}})
const source=require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
eval(source+`
el('demo').onclick()
assert.match(el('stats').innerHTML,/10m 0s/)
el('save').onclick()
el('follow').onclick()
assert.match(el('guide').textContent,/nearest/)
el('rec').onclick()
assert.equal(track.flat().length,1)
el('rides').onchange({target:{value:'0'}})
assert.equal(track.flat().length,61)
assert.equal(Math.round(metres({x:0,y:0},{x:1,y:0})),111195)
load([[{x:0,y:0,t:0},{x:0,y:0,t:60000}]],'test')
assert.match(el('stats').innerHTML,/Idle<b>1m 0s/)
`)
let exported
document.createElement=()=>({click(){}})
global.URL={createObjectURL(blob){exported=blob}}
global.setTimeout=()=>{}
elements.demo.onclick()
elements.out.onclick()
exported.text().then(xml=>{
 assert.equal(xml.split('<trkpt ').length-1,61)
 if(process.argv.includes('--sample')) console.log(xml)
})
