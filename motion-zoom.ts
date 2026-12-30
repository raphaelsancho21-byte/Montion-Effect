import type { EffectDefinition } from "@/effects/types";
export const motionZoomDefinition: EffectDefinition = {
 type: "motion-zoom", name: "Motion Zoom", keywords: ["zoom","motion","in","out"],
 params: [
 {key:"direction",label:"Direction (1 In, -1 Out)",type:"number",default:1,min:-1,max:1,step:2},
 {key:"amount",label:"Zoom",type:"number",default:2,min:1,max:4,step:0.1},
 {key:"duration",label:"Duration (seconds)",type:"number",default:0.5,min:0.1,max:5,step:0.1},
 {key:"blur",label:"Motion Blur",type:"number",default:20,min:0,max:100,step:1},
 {key:"centerX",label:"Center X",type:"number",default:0,min:-1000,max:1000,step:1},
 {key:"centerY",label:"Center Y",type:"number",default:0,min:-1000,max:1000,step:1}
 ],
 renderer:{passes:[]}
};
export function motionZoomAt(params: Record<string, unknown>, time: number, start: number, duration: number) {
 const n=(k:string,d:number)=>typeof params[k]==="number"?params[k] as number:d;
 const d=Math.min(duration,Math.max(.001,n("duration",.5)));
 const direction=n("direction",1);
 const raw=direction>=0?Math.min(1,Math.max(0,(time-start)/d)):Math.min(1,Math.max(0,(time-(start+duration-d))/d));
 const t=raw*raw*(3-2*raw);
 const scale=1+(n("amount",2)-1)*t;
 const velocity=(raw>0&&raw<1)?6*raw*(1-raw):0;
 return {scale,blur:n("blur",20)*velocity,centerX:n("centerX",0),centerY:n("centerY",0)};
}
