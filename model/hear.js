importScripts('ort.wasm.min.js');
ort.env.wasm.numThreads=1;
ort.env.wasm.wasmPaths=new URL('.',self.location.href).href;
ort.env.logLevel='error';
let model;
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
       let id=0;
       for(let i=1;i<b.length;i++)if(b[i]>b[id])id=i;
       frames.push({t:(j+k*stride)/16000,id,p:b[id]});
     }
     Object.values(r).forEach(t=>t.dispose());x.dispose();
     postMessage({progress:Math.min(1,(j+count*stride)/samples.length)});
   }
   postMessage({frames});
 }catch(e){postMessage({error:String(e)})}
};
