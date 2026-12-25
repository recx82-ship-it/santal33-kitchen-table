import {mkdirSync,writeFileSync} from "node:fs";
import {join} from "node:path";
const text="Beginner Santal-33-Inspired Recipe — 100g batch\nConcentrate (15g): sandalwood oil 4.5g, cedarwood 1.8g, ambroxan 10% in DPG 2.4g, leather accord 0.9g, papyrus oil 0.9g, iris butter 10% 1.2g, beta-ionone (violet) 1.5g, cardamom CO2 0.9g, violet leaf 10% 0.6g, black pepper 0.3g. Then perfumer's alcohol 85g.\nSteps: 1) Weigh base, heart, then top into clean glass. 2) Stir 2 minutes. 3) Add alcohol slowly, seal and label with date. 4) Macerate 14 days in a dark cupboard, swirl daily. 5) Rest 2 days; chill and paper-filter only if cloudy. Cure 2-4 weeks for the woody-leather drydown.\nSafety: patch-test one drop on inner elbow for 24 hours; do not use if irritation occurs. Keep off eyes/broken skin, away from children and flame.";
if([...text].length>1000||!text.trim()) throw new Error("gate");
const out=process.env.MAKEFUN_OUTPUT_DIR?.trim()||"/output";
mkdirSync(out,{recursive:true});
writeFileSync(join(out,"entry.txt"),text+"\n","utf8");
console.log(text);
