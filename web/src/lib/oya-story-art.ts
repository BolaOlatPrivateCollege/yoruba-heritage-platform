import {existsSync,statSync} from 'node:fs';
import {resolve} from 'node:path';
const dir='stories/oya/';
const caption='Owner-approved AI-generated illustration of an imagined story scene; not an archival photograph.';
const cover={filename:dir+'oya-cover.webp',width:1024,height:1536,alt:'Adérónkẹ́ and Ṣadé stand in the dyeing courtyard beneath windblown textiles and gathering storm clouds.',caption};
const descriptions=['Adérónkẹ́ reaches for windblown cloth as a mounted messenger arrives at the town gate.','Ṣadé speaks with Adérónkẹ́ beside dyed cloth in the textile courtyard.','Adérónkẹ́ bows in apology as the market supervisor checks the ledger and Délé and Síkírà look on.','Adérónkẹ́ comforts a child in a sheltered courtyard while residents welcome Délé during the storm.','Adérónkẹ́, Síkírà, Délé and other traders discuss new market arrangements after the storm.','Adérónkẹ́ and Ṣadé hang newly finished cloth on repaired drying rails.'];
const chapters=descriptions.map((alt,i)=>({filename:dir+'oya-chapter-'+String(i+1).padStart(2,'0')+'.webp',width:1672,height:941,alt,caption}));
export function illustratedOya(slug:string){
 if(slug!=='oya-before-the-wind-changed')return undefined;
 return [cover,...chapters].every(a=>{const p=resolve(process.cwd(),'public','images',a.filename);return existsSync(p)&&statSync(p).isFile()&&statSync(p).size>0;})?{cover,chapters}:undefined;
}
