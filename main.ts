import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),X=v=>v&&typeof v=='object'&&typeof v.e=='string',L=Math.floor;
const D='#DIV/0!',V='#VALUE!',A='#N/A',Z='#CIRC!',Rf='#REF!',Nm='#NAME?',Nu='#NUM!';
const T=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const a=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(src){
const ts=[];let i=0,m;T.lastIndex=0;
while(T.lastIndex<src.length&&(m=T.exec(src)))ts.push(m);
const o=v=>ts[i]&&ts[i][5]===v;
const B=(n,q)=>()=>{let a=n();while(ts[i]&&q.includes(ts[i][5]))a=['b',ts[i++][5],a,n()];return a};
const p=()=>{
const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1)];
if(t[3]){const q=t[3].replaceAll('$','').split(':').map(a),u=q[0],z=q[1]||u;return q[1]?['g',u[0],u[1],z[0],z[1]]:['r',u[0],u[1]]}
if(t[4]){const w=t[4].toUpperCase();
if(o('(')){i++;const g=[];while(!o(')')){g.push(C());if(o(','))i++}i++;return['f',w,g]}
return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['m',w]}
const e=C();i++;return e};
const u=()=>(o('-')||o('+')?['n',ts[i++][5],u()]:p());
const y=()=>{let a=u();while(o('%'))i++,a=['p',a];return a};
const C=B(B(B(B(B(y,'^'),'*/'),'+-'),'&'),'=<> <= >=');
return C()}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v==='number'?v:v===null?0:X(v)?v:typeof v==='boolean'?v?1:0:(m=>m===null?E(V):+m[1]/(m[2]==='%'?100:1))(v.match(NT));
const S=v=>typeof v==='string'?v:v===null?'':X(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':String(+v.toPrecision(15));
const Bo=v=>typeof v==='boolean'?v:X(v)?v:v===null?false:typeof v==='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:E(V))(v.toUpperCase());
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const K=(a,b)=>{
if(a===null||b===null){
if(a===null&&b===null)return 0;
const z=rk(a===null?b:a);
if(a===null)a=[0,'',false][z];else b=[0,'',false][z]}
const x=rk(a),y=rk(b);
if(x!==y)return x<y?-1:1;
if(x===1){a=a.toLowerCase();b=b.toLowerCase()}
return (a>b)-(a<b)};
const F=x=>Number.isFinite(x)?x:E(Nu);
const W=v=>X(v)?v:Math.trunc(v);
const Cc=(a,l,h)=>a.length>=l&&a.length<=h;
function w(text){
const cells=[],ord=[];
for(const line of text.split('\n')){
if(!line)continue;
const[r,s]=line.split('\t'),[c,q]=a(r),x={c,r:q,f:r};
if(s[0]==='='){x.a=P(s.slice(1));ord.push(x)}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cells[q*32+c]=x}
const fo=cells.filter(x=>x&&x.a);
for(const f of fo){
const out=new Set();
const wk=n=>{
if(!Array.isArray(n))return;
const k=n[0];
if(k==='r'){const g=cells[n[2]*32+n[1]];if(g&&g.a)out.add(g)}
else if(k==='g'){for(const g of fo)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])out.add(g)}
else for(const z of n)wk(z)};
wk(f.a);f.d=[...out]}
for(const f of fo){const vs=new Set(),df=z=>z===f||!vs.has(z)&&(vs.add(z),z.d.some(df));if(f.d.some(df))f.ci=1}
const g=(c,r)=>{
const x=cells[r*32+c];
if(!x)return null;
if(!x.a)return x.v;
if(x.ci)return E(Z);
if(x.v===undefined)x.v=v(x.a)??0;
return x.v};
const R=n=>n[0]==='g'?n.slice(1):n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const G=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
const U=a=>{const o=[];for(const x of a){const q=R(x);for(const z of q?G(q):[N(v(x))]){if(X(z))return z;if(typeof z==='number')o.push(z)}}return o};
const J=(z,l,t)=>{
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(x===null||X(x)||rk(x)!==rk(z))continue;
const o=K(x,z);
if(t===0){if(o===0)return k}
else if(t===1?o<=0:o>=0)f=k;
else break}
return f};
const H=(a,l)=>{
if(!Cc(a,1,2))return E(V);
const t=S(v(a[0]));if(X(t))return t;
const n=a.length===2?W(N(v(a[1]))):1;if(X(n))return n;
if(n<0)return E(V);
return l?t.slice(0,n):n===0?'':t.slice(-n)};
const Q=(a,k)=>{
if(!Cc(a,1,1))return E(V);
let n=N(v(a[0]));if(X(n))return n;
n=L(n);
if(n<61||n>2958465)return E(Nu);
const d=new Date((n-25569)*864e5);
return d[['getUTCFullYear','getUTCMonth','getUTCDate'][k]]()+(k===1?1:0)};
const Ag=(a,k)=>{const x=U(a);if(X(x))return x;let s=0;for(const z of x)s+=z;return k===0?F(s):k===1?x.length?F(s/x.length):E(D):x.length?x.reduce((p,z)=>k===2?(z<p?z:p):(z>p?z:p)):0};
const M={
SUM:a=>Ag(a,0),
AVERAGE:a=>Ag(a,1),
MIN:a=>Ag(a,2),
MAX:a=>Ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){n+=G(q).filter(z=>typeof z==='number').length;continue}const z=v(x);n+=typeof z==='number'||typeof z==='boolean'||typeof z==='string'&&!X(N(z))?1:0}return n},
IF:a=>{
if(!Cc(a,2,3))return E(V);
const c=Bo(v(a[0]));if(X(c))return c;
if(c)return v(a[1]);
return a.length===3?v(a[2]):false},
VLOOKUP:a=>{
if(!Cc(a,3,4))return E(V);
const z=v(a[0]);if(X(z))return z;
if(z===null)return E(A);
const q=R(a[1]);if(!q)return E(V);
const col=W(N(v(a[2])));if(X(col))return col;
const ap=a.length===4?Bo(v(a[3])):true;if(X(ap))return ap;
if(col<1)return E(V);
if(col>q[2]-q[0]+1)return E(Rf);
const k=J(z,G([q[0],q[1],q[0],q[3]]),ap?1:0);
if(k<0)return E(A);
return g(q[0]+col-1,q[1]+k)},
INDEX:a=>{
if(!Cc(a,2,3))return E(V);
const q=R(a[0]);if(!q)return E(V);
let r=W(N(v(a[1])));if(X(r))return r;
let c=1;
if(a.length===3){c=W(N(v(a[2])));if(X(c))return c}
else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}
if(r<1||c<1)return E(V);
if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(Rf);
return g(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{
if(!Cc(a,2,3))return E(V);
const z=v(a[0]);if(X(z))return z;
if(z===null)return E(A);
const q=R(a[1]);if(!q)return E(V);
let t=1;
if(a.length===3){t=W(N(v(a[2])));if(X(t))return t;t=Math.sign(t)}
if(q[1]!==q[3]&&q[0]!==q[2])return E(A);
const k=J(z,G(q),t);
return k<0?E(A):k+1},
CONCAT:a=>{
let s='';
for(const x of a){
const q=R(x);
for(const z of q?G(q):[v(x)]){
const t=S(z);if(X(t))return t;s+=t}}
return s},
LEFT:a=>H(a,1),
RIGHT:a=>H(a,0),
LEN:a=>{
if(!Cc(a,1,1))return E(V);
const t=S(v(a[0]));return X(t)?t:t.length},
DATE:a=>{
if(!Cc(a,3,3))return E(V);
const p=a.map(x=>W(N(v(x))));for(const z of p)if(X(z))return z;
const[y,m,d]=p;
if(y<1900||y>9999)return E(Nu);
const s=Date.UTC(y,m-1,d)/864e5+25569;
if(s<61||s>2958465)return E(Nu);
return s},
YEAR:a=>Q(a,0),
MONTH:a=>Q(a,1),
DAY:a=>Q(a,2)};
function v(n){
const k=n[0];
if(k==='l')return n[1];
if(k==='r')return g(n[1],n[2]);
if(k==='g')return E(V);
if(k==='m')return E(Nm);
if(k==='n'){const z=v(n[2]);return n[1]==='+'?z:(x=>X(x)?x:-x||0)(N(z))}
if(k==='p'){const x=N(v(n[1]));return X(x)?x:x/100}
if(k==='f'){const f=M[n[1]];return f?f(n[2]):E(Nm)}
return b(n[1],v(n[2]),v(n[3]))}
function b(op,a,c){
if(op==='&'){const s=S(a);if(X(s))return s;const t=S(c);return X(t)?t:s+t}
if(op==='='||op==='<>'||op==='<'||op==='>'||op==='<='||op==='>='){
if(X(a))return a;if(X(c))return c;
const o=K(a,c);
return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=N(a);if(X(x))return x;
const y=N(c);if(X(y))return y;
if(op==='/')return y===0?E(D):F(x/y);
if(op==='^'){
if(x===0&&y===0)return E(Nu);
if(x===0&&y<0)return E(D);
const p=Math.pow(x,y);
return Number.isNaN(p)?E(Nu):F(p)}
return F(op==='+'?x+y:op==='-'?x-y:x*y)}
const fm=z=>X(z)?z.e:typeof z==='boolean'?(z?'TRUE':'FALSE'):typeof z==='string'?JSON.stringify(z):String(z);
return ord.map(x=>x.f+'\t'+fm(g(x.c,x.r))+'\n').join('')}
for(const id of readdirSync(I)){
const d=O+'/'+id;
mkdirSync(d,{recursive:true});
writeFileSync(d+'/values.txt',w(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
