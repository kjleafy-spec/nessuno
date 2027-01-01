// The cast: 3D characters rendered in Blender, shown as film stills with moving mouths, blinks and moods
let M=null;const C=new Map;export const ready=fetch('./people.json').then(r=>r.json()).then(j=>M=j);
const P={};const pack=g=>P[g]??=fetch('./people/'+g+'.json').then(r=>r.json()).catch(()=>{delete P[g];return{}});
const img=n=>{let i=C.get(n);if(!i){i=new Image;i.decoding='async';i.p=new Promise(r=>i.onload=i.onerror=r);pack(/^(you[a-h]|[a-z]+)/.exec(n)[0]).then(d=>i.src=d[n]?'data:image/webp;base64,'+d[n]:'data:,');C.set(n,i);if(C.size>140){const k=C.keys().next().value;C.delete(k)}}return i};
const ok=i=>i.complete&&i.naturalWidth;
export const LOOK=Object.fromEntries(['gino','ofelia','nico','armando','preside','vigile','bianca','locatelli','piero','testa','pesenti','sandro','geometra'].map(k=>[k,{k}]));
export const LOOKS='abcdefgh'.split('');export const me=(m,suit)=>({k:'you'+(LOOKS.includes(m.look)?m.look:'a')+suit,you:1});
const mo=(o,m)=>o.you?'calm':m=='sad'?'shock':m;
// fetch the still (and, for a talk, every mood) before it is needed
export const load=async(o,all)=>{await ready;const n=(o.you||!all?['calm']:['calm','happy','angry','shock']).map(m=>o.k+'_'+m),l=n.flatMap(b=>[b,...Object.keys(M).filter(k=>k.startsWith(b+'_'))]);await Promise.all(l.map(k=>img(k).p))};
export function face(x,o,{mood='calm',talk=0,t=0}={}){if(!M)return false;let b=o.k+'_'+mo(o,mood),i=img(b);if(!ok(i)){b=o.k+'_calm';i=img(b);if(!ok(i))return false}
const br=Math.sin(t*1.5),k=1+br*.0035;x.save();x.imageSmoothingQuality='high';x.translate(200,480);x.rotate(Math.sin(t*.55)*.006+(talk?Math.sin(t*5.1)*.004:0));x.scale(k,k*(1+br*.002));x.translate(-200,-480+(talk?Math.abs(Math.sin(t*3.7))*-1.6:0));x.drawImage(i,0,0,400,480);
const cr=n=>{const c=M[n],q=c&&img(n);if(c&&ok(q)){const s=400/c[4];x.drawImage(q,c[0]*s,c[1]*s,c[2]*s,c[3]*s)}};
if(talk>0){const v=Math.abs(Math.sin(t*11)*Math.sin(t*6.3+1)+.25*Math.sin(t*17)),two=M[b+'_t1'];if(v>.62)cr(two?b+'_t1':b+'_t0');else if(v>.24)cr(b+'_t0')}
if((t%4.7)>4.56||(t%11.3)>11.17)cr(b+'_b');x.restore();return true}
