import {existsSync,statSync} from 'node:fs';
import {resolve} from 'node:path';
const dir='stories/yemoja/';
const caption='Owner-approved AI-generated illustration of an imagined story scene; not an archival photograph.';
const cover={filename:dir+'yemoja-cover.webp',width:1024,height:1536,alt:'Títí and Yéjídé look towards the river with a notebook and an old family photograph.',caption};
const descriptions=['Títí examines a family photograph as Yéjídé opens the wooden memory chest.','Títí and Kẹ́hìndé listen to a basket maker beside the river.','Títí records requests for supplies with adult supervision inside a community shelter during rain.','Títí listens to a woman recalling her lost photograph and records her account.','Pupils and community members examine three drawings of the river at a school exhibition.','Títí, Yéjídé and her younger cousin walk beside the river.'];
const chapters=descriptions.map((alt,i)=>({filename:dir+'yemoja-chapter-'+String(i+1).padStart(2,'0')+'.webp',width:1672,height:941,alt,caption}));
export function illustratedYemoja(slug:string){
 if(slug!=='yemoja-river-that-remembered')return undefined;
 return [cover,...chapters].every(a=>{const p=resolve(process.cwd(),'public','images',a.filename);return existsSync(p)&&statSync(p).isFile()&&statSync(p).size>0;})?{cover,chapters}:undefined;
}
