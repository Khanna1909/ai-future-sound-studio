importScripts('ort.wasm.min.js');
ort.env.wasm.numThreads=1;
ort.env.wasm.wasmPaths=new URL('.',self.location.href).href;
ort.env.logLevel='error';
let model;
// AudioSet may give high scores to both a broad class and its descendants.
// Prefer a more precise label only when it has strong support in the same frame.
const children=new Map([
  [67,[68,131]],[68,[69,80]],[69,[70,75]],[76,[77,80]],
  [81,[82,102]],[82,[83,84]],[93,[94,102]],[94,[95,96]],
  [103,[104,131]],[106,[107,116]],[121,[122,126]],
  [132,[133,209]],[133,[134,209]],[195,[196,198]],
  [282,[283,291]],[283,[284,285]],[294,[295,336]],[300,[301,321]]
]);
function selectLabel(b){
  let id=0;
  for(let i=1;i<b.length;i++)if(b[i]>b[id])id=i;
  const floor=Math.max(.6,b[id]*.7);
  while(children.has(id)){
    const [first,last]=children.get(id);
    let best=first;
    for(let i=first+1;i<=last;i++)if(b[i]>b[best])best=i;
    if(b[best]<floor)break;
    id=best;
  }
  return id;
}
onmessage=async({data:samples})=>{
 try{
   model ??= await ort.InferenceSession.create('yamnet.onnx',{executionProviders:['wasm'],graphOptimizationLevel:'all'});
   const frames=[], stride=7680, count=18;
   for(let j=0;j<samples.length;j+=count*stride){
     const data=samples.slice(j,j+(count+1)*stride);
     if(data.length<256&&j)break;
     const x=new ort.Tensor('float32',data,[data.length]);
     const r=await model.run({[model.inputNames[0]]:x});
     const scores=Object.values(r).find(t=>t.dims[1]===521);
     if(!scores)throw Error('No 521-class output');
     for(let k=0;k<Math.min(count,scores.dims[0]);k++){
       const b=scores.data.subarray(521*k,521*(k+1));
       const id=selectLabel(b);
       frames.push({t:(j+k*stride)/16000,id,p:b[id]});
     }
     Object.values(r).forEach(t=>t.dispose());x.dispose();
     postMessage({progress:Math.min(1,(j+count*stride)/samples.length)});
   }
   postMessage({frames});
 }catch(e){postMessage({error:String(e)})}
};
