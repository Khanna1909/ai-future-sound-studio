'use strict';
importScripts('ort.wasm.min.js');
ort.env.wasm.numThreads=1;
ort.env.wasm.wasmPaths=new URL('.',self.location.href).href;
ort.env.logLevel='error';
let loading;
async function load(){
 const get=async name=>{const r=await fetch(name);if(!r.ok)throw Error(name);return r};
 const [model,txt,idx]=await Promise.all([
  ort.InferenceSession.create('ideas.onnx',{executionProviders:['wasm']}),
  get('ideas-vocab.txt').then(r=>r.text()),
  get('ideas-index.bin').then(r=>r.arrayBuffer())
 ]);
 const vocab=new Map(txt.split(/\r?\n/).map((word,i)=>[word,i]));
 const matrix=new Int8Array(idx),n=matrix.length/312,scaled=new Float32Array(matrix.length),mean=new Float32Array(312);
 if(!Number.isInteger(n)||vocab.get('[CLS]')!==2)throw Error('index');
 for(let j=0;j<n;j++){
  const k=j*312;
  let norm=0;for(let i=0;i<312;i++)norm+=matrix[k+i]**2;
  norm=Math.sqrt(norm)||1;
  for(let i=0;i<312;i++){scaled[k+i]=matrix[k+i]/norm;mean[i]+=scaled[k+i]/n}
 }
 return {vocab,model,scaled,mean,n}
}
function tokens(text,vocab){
 const ids=[2];
 for(const word of text.toLowerCase().normalize('NFC').match(/[\p{L}\p{N}]+|[^\s\p{L}\p{N}]/gu)||[]){
  let a=0,parts=[];
  while(a<word.length){
   let b=word.length,part;
   for(;b>a;b--){part=vocab.get((a?'##':'')+word.slice(a,b));if(part!==undefined)break}
   if(b===a){parts=[1];break}
   parts.push(part);a=b
  }
  ids.push(...parts)
 }
 return Int32Array.from([...ids.slice(0,191),3])
}
self.onmessage=async({data:{text,id}})=>{
 try{
  const {model,vocab,scaled,mean,n}=await(loading??=load());
  const ids=tokens(text,vocab),tensor=a=>new ort.Tensor('int32',a,[a.length]);
  const t=tensor(ids),p=tensor(ids.map((_,i)=>i));
  const result=await model.run({tokens:t,positions:p}),out=Object.values(result)[0];
  const query=out.data,sim=new Float32Array(n);
  let q=0,norm=0;for(const v of query)q+=v*v;
  for(let i=0;i<312;i++){query[i]=query[i]/Math.sqrt(q)-mean[i];norm+=query[i]**2}
  for(let j=0;j<n;j++){
   let dot=0,sq=0;
   for(let i=0;i<312;i++){const v=scaled[312*j+i]-mean[i];dot+=query[i]*v;sq+=v*v}
   sim[j]=dot/Math.sqrt(Math.max(1e-10,sq*norm))
  }
  out.dispose();t.dispose();p.dispose();
  postMessage({id,sim},[sim.buffer])
 }catch(e){loading=null;postMessage({id,error:true})}
};
