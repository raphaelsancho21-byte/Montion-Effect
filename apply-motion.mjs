import { readFileSync, writeFileSync, copyFileSync, existsSync } from "node:fs";
const root = process.argv[2] || "opencut-classic";
function edit(path, fn) {
 const file=root+"/"+path, before=readFileSync(file,"utf8"), after=fn(before);
 if(after===before) { console.log("Already patched: "+path); return; }
 writeFileSync(file,after);
}
function replace(s,a,b){if(!s.includes(a))throw new Error("Missing anchor: "+a);return s.replace(a,b);}
copyFileSync("motion-zoom.ts",root+"/apps/web/src/effects/definitions/motion-zoom.ts");
edit("apps/web/src/effects/definitions/index.ts",s=>s.includes("motionZoomDefinition")?s:replace(s,'const defaultEffects = [blurEffectDefinition];','import { motionZoomDefinition } from "./motion-zoom";\nconst defaultEffects = [blurEffectDefinition, motionZoomDefinition];'));
edit("apps/web/src/services/renderer/nodes/visual-node.ts",s=>s.includes("motionZoom?:")?s:replace(s,"export interface VisualNodeParams {","export interface VisualNodeParams {\n motionZoom?: Array<{params: Record<string, unknown>; start: number; duration: number}>;"));
edit("apps/web/src/services/renderer/scene-builder.ts",s=>{
 if(s.includes("const motionLayers ="))return s;
 return replace(s,"\tif (background.type === \"blur\") {",`\t// Motion Zoom applies to video and image nodes that overlap the effect layer.
 const motionLayers = visibleTracks.flatMap(track => track.elements.filter(
  element => element.type === "effect" && element.effectType === "motion-zoom"
 ));
 for (const node of allNodes) {
  if (!(node instanceof VideoNode || node instanceof ImageNode)) continue;
  node.params.motionZoom = motionLayers.filter(effect =>
   effect.startTime < node.params.timeOffset + node.params.duration &&
   effect.startTime + effect.duration > node.params.timeOffset
  ).map(effect => ({params:effect.params,start:effect.startTime,duration:effect.duration}));
 }
 if (background.type === "blur") {`);
});
edit("apps/web/src/services/renderer/resolve.ts",s=>{
 if(s.includes("motionZoomAt"))return s;
 s='import { motionZoomAt } from "@/effects/definitions/motion-zoom";\n'+s;
 s=replace(s,"\tconst opacity = resolveOpacityAtTime({",`\tlet motionBlur = 0;
 for (const motion of params.motionZoom ?? []) {
  if (context.time < motion.start || context.time > motion.start + motion.duration) continue;
  const z = motionZoomAt(motion.params, context.time / 120000, motion.start / 120000, motion.duration / 120000);
  transform.scaleX *= z.scale;
  transform.scaleY *= z.scale;
  transform.position.x = z.centerX + (transform.position.x - z.centerX) * z.scale;
  transform.position.y = z.centerY + (transform.position.y - z.centerY) * z.scale;
  motionBlur = Math.max(motionBlur, z.blur);
 }
 const opacity = resolveOpacityAtTime({`);
 s=replace(s,"\t\teffectPasses: resolveEffectPassGroups({","\t\teffectPasses: [...resolveEffectPassGroups({");
 const old="\t\t\theight: effectHeight,\n\t\t}),";
 return replace(s,old,`\t\t\theight: effectHeight,
  }),
  ...(motionBlur > 0 ? [buildGaussianBlurPasses({sigmaX:motionBlur/5,sigmaY:motionBlur/5})] : [])],`);
});
console.log("Motion Zoom overlay applied.");
