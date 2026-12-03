import {existsSync,statSync} from 'node:fs';
import {resolve} from 'node:path';
export const oyaNarration={src:'/audio/stories/oya/oya-full-narration.mp3',seconds:630.360813,duration:'10 min 30 sec',label:'Ọya'};
export function narratedOya(slug:string){
 if(slug!=='oya-before-the-wind-changed')return undefined;
 const p=resolve(process.cwd(),'public',oyaNarration.src.slice(1));
 return existsSync(p)&&statSync(p).isFile()&&statSync(p).size>0?oyaNarration:undefined;
}
