import {existsSync,statSync} from 'node:fs';
import {resolve} from 'node:path';
export const yemojaNarration={src:'/audio/stories/yemoja/yemoja-full-narration.mp3',seconds:647.28,duration:'10 min 47 sec',label:'Yemọja'};
export function narratedYemoja(slug:string){
 if(slug!=='yemoja-river-that-remembered')return undefined;
 const p=resolve(process.cwd(),'public',yemojaNarration.src.slice(1));
 return existsSync(p)&&statSync(p).isFile()&&statSync(p).size>0?yemojaNarration:undefined;
}
