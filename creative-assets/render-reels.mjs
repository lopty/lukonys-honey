import {spawn} from 'node:child_process';
import {stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const base=fileURLToPath(new URL('../public/',import.meta.url));
function run(args){return new Promise((resolve,reject)=>{const p=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y',...args],{windowsHide:true,stdio:['ignore','ignore','pipe']});let error='';p.stderr.on('data',b=>error+=b.toString());p.on('error',reject);p.on('exit',code=>code===0?resolve():reject(Error(error||'Video render failed')));});}
const output=['-an','-c:v','libx264','-preset','fast','-crf','25','-pix_fmt','yuv420p','-movflags','+faststart','-threads','2'];
const stories=[['raspberry-breakfast-campaign-v1.webp','raspberry-breakfast-v1.mp4'],['ginger-lemon-tea-campaign-v1.webp','ginger-lemon-tea-v1.mp4'],['honey-tasting-story-v1.webp','honey-tasting-v1.mp4'],['honey-gift-story-v1.webp','honey-gifting-v1.mp4']];
for(const [image,file] of stories){const clauses=[
 "[a]zoompan=z='1+0.05*on/95':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=96:s=720x1280:fps=24,setpts=PTS-STARTPTS[a1]",
 "[b]zoompan=z='1.12+0.04*on/95':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)*0.52':d=96:s=720x1280:fps=24,setpts=PTS-STARTPTS[b1]",
 "[c]zoompan=z='1.06-0.04*on/95':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=96:s=720x1280:fps=24,setpts=PTS-STARTPTS[c1]"
 ];
 const filter="[0:v]scale=1440:2560:force_original_aspect_ratio=increase,crop=1440:2560,split=3[a][b][c];"+clauses.join(';')+';[a1][b1][c1]concat=n=3:v=1:a=0[out]';
 await run(['-i',base+'images/'+image,'-filter_complex',filter,'-map','[out]','-t','12',...output,base+'media/'+file]);console.log(file,Math.round((await stat(base+'media/'+file)).size/1024)+' KB');
}
await run(['-i',base+'images/honey-campaign-banner-v1.webp','-vf',"scale=3200:1800:force_original_aspect_ratio=increase,crop=3200:1800,zoompan=z='1+0.035*on/239':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=240:s=1440x810:fps=24",'-t','10',...output,base+'media/honey-campaign-banner-v1.mp4']);
console.log('Hero loop:',Math.round((await stat(base+'media/honey-campaign-banner-v1.mp4')).size/1024)+' KB');
