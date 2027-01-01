// Saved game, levels, ranks, words
import{JOBS,WHO,REAL}from'./story.js';export{JOBS,WHO,REAL};
export const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],h=t=>{const d=document.createElement('template');d.innerHTML=t.trim();return d.content.firstElementChild},sleep=t=>new Promise(r=>setTimeout(r,t)),shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},pick=(a,n)=>shuf(a).slice(0,n);
export const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const KEY='nessuno-1';const blank=()=>({me:{look:'a'},made:0,name:'',xp:0,cash:0,pts:0,sk:{tongue:0,ear:0,nerve:0,charm:0},jobs:{},w:{},crew:[],suits:['rain'],suit:'rain',ride:0,real:{cur:null,n:0,day:0,c:0},end:0,best:0,spar:{d:0,c:0},opt:{timer:1,mus:1,fx:1,en:0},tut:0});
export let S=blank();try{const o=JSON.parse(localStorage.getItem(KEY)||'{}'),b=blank();S={...b,...o,me:{...b.me,...o.me},sk:{...b.sk,...o.sk},real:{...b.real,...o.real},spar:{...b.spar,...o.spar},opt:{...b.opt,...o.opt}}}catch{}
export const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};export const reset=()=>{const o=S.opt;Object.assign(S,blank());S.opt=o;save()};
export const today=()=>{const d=new Date;return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
export const need=l=>85+22*l;export const levelOf=x=>{let l=1;while(l<100&&x>=need(l)){x-=need(l);l++}return{l,x,n:need(l)}};export const lv=()=>levelOf(S.xp).l;
export const RANKS=[[1,'Nessuno','Nobody'],[6,'Faccia nota','A known face'],[15,'Uomo di fiducia','Trusted man'],[35,'Braccio destro','Right-hand man'],[60,'Capo','Captain'],[100,'Il Boss','The Boss']];export const rank=(l=lv())=>[...RANKS].reverse().find(r=>l>=r[0]);
export const SK={tongue:['Parlantina','Quick tongue','+12% respect from every talk'],ear:['Orecchio','Sharp ear','2 more free translations per talk'],nerve:['Nervi','Nerve','+1 heart in every talk'],charm:['Fascino','Charm','+1 charm: removes a wrong answer']};
export const SUIT=[['rain','Impermeabile','The raincoat you came in',0,{}],['prof','Il professore','Gets respect at school',0,{xp:.05},'Win 3 jobs'],['grey','Completo grigio','People pay a man in grey',260,{cash:.25}],['velvet','Smoking rosso','Velvet. One more charm',520,{charm:1}],['white','Il bianco','Nobody dares to spill on it. One more heart',950,{nerve:1}],['boss','Il cappotto','Ofelia gives it, nobody can buy it',0,{xp:.2,nerve:1},'6 gold words']];
export const RIDE=[['A piedi','On foot',0,0],['La bicicletta','The bicycle',140,1],['La Vespa rossa','The red Vespa',480,2],['La Cinquecento','The Fiat 500',1300,3]];
export const ITEMS=[[1,'Il santino','The lucky card','+1 charm',{charm:1}],[3,"L'orologio d'oro",'The gold watch','+3 seconds to answer',{time:3}],[6,'Il cappotto del boss',"The boss's coat",'The best suit in the game',{}],[10,"L'anello di Ofelia","Ofelia's ring",'+1 heart',{nerve:1}],[15,'La ricetta','The recipe','+25% respect',{xp:.25}]];
export const golds=()=>Object.values(S.w).filter(w=>w.g).length;
export const perk=k=>{const s=SUIT.find(q=>q[0]==S.suit)[4];let v=s[k]||0;const g=golds();for(const i of ITEMS)if(g>=i[0])v+=i[4][k]||0;return v};
export const CREW={gino:['Gino','Espresso','Gives back one heart','caffe'],nico:['Nico','Soffiata','Whispers the first half of the answer','nico'],armando:['Armando','La chiave','Skips a line you cannot answer','bidello'],bianca:['Bianca','Ferma il tempo','Stops the clock for this line','bianca'],piero:['Piero','Il baro','Your next mistake does not count','nonno']};
export const slots=()=>lv()>=10?3:2;
export const doneN=()=>JOBS.filter(j=>S.jobs[j.id]).length;
export const open=i=>{if(S.jobs[JOBS[i].id])return true;const d=JOBS.findIndex(j=>!S.jobs[j.id]);if(i==d)return true;return i==d+1&&!JOBS[i].boss&&!JOBS[d].boss};
export const WORDS=JOBS.flatMap(j=>j.w.map(w=>({...w,job:j.id})));
export const met=()=>WORDS.filter(w=>S.w[w.it]);
export const grade=(it,ok)=>{const w=S.w[it]??={b:0,g:0};w.b=ok?Math.min(5,w.b+1):Math.max(0,w.b-1);save()};
export const meet=j=>{for(const w of j.w)S.w[w.it]??={b:0,g:0};save()};
export const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'`]/g,"' ").replace(/[^a-z0-9' ]+/g,' ').replace(/'/g,'').replace(/\s+/g,' ').trim();
const lev=(a,b)=>{const m=a.length,n=b.length;let p=Array.from({length:n+1},(_,i)=>i);for(let i=1;i<=m;i++){const q=[i];for(let j=1;j<=n;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!=b[j-1]));p=q}return p[n]};
// how close is what was said to the line, 0..1, plus which words were heard
export const match=(said,line)=>{const A=norm(said).split(' ').filter(Boolean),B=norm(line).split(' ').filter(Boolean),d=Array.from({length:A.length+1},()=>Array(B.length+1).fill(0)),eq=(a,b)=>a==b||(b.length>3&&lev(a,b)<=(b.length>6?2:1));for(let i=1;i<=A.length;i++)for(let j=1;j<=B.length;j++)d[i][j]=eq(A[i-1],B[j-1])?d[i-1][j-1]+1:Math.max(d[i-1][j],d[i][j-1]);const got=new Set;let i=A.length,j=B.length;while(i&&j){if(eq(A[i-1],B[j-1])&&d[i][j]==d[i-1][j-1]+1){got.add(j-1);i--;j--}else if(d[i-1][j]>=d[i][j-1])i--;else j--}return{p:B.length?got.size/B.length:0,got,B,extra:A.length-got.size}};
export const addXP=n=>{const a=lv();S.xp+=Math.round(n);const b=lv();S.pts+=b-a;save();return[a,b]};
