import f from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const X=c=>{throw{e:c}},E=v=>v&&v.e;
const TR=/\s*(?:(\d+(\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function G(src){const ts=[];let m;TR.lastIndex=0;while(TR.lastIndex<src.length){if(!(m=TR.exec(src)))break;ts.push(m[1]?['n',+m[1]]:m[3]?['s',m[3].slice(1,-1).replaceAll('""','"')]:m[4]?['r',m[4].replaceAll('$','')]:m[5]?['w',m[5].toUpperCase()]:['o',m[6]]);}let i=0;
const is=v=>ts[i]&&ts[i][0]=='o'&&ts[i][1]==v;
const bp=o=>+'111233445'['=<>&+-*/^'.indexOf(o[0])];
function pr(b){let t=ts[i++],a;
if(t[0]=='n'||t[0]=='s')a=['l',t[1]];
else if(t[0]=='r'){const p=t[1].split(':'),A=cc(p[0]),B=p[1]?cc(p[1]):A;a=['g',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1]),p[1]?1:0];}
else if(t[0]=='w'){if(is('(')){i++;const g=[];if(!is(')'))do g.push(pr(0));while(is(',')&&i++);i++;a=['f',t[1],g];}else if(t[1]=='TRUE'||t[1]=='FALSE')a=['l',t[1][0]=='T'];else a=['w',t[1]];}
else if(t[1]=='('){a=pr(0);i++;}
else if(t[1]=='-'||t[1]=='+')a=['u',t[1],pr(6)];
while((t=ts[i])&&t[0]=='o'){const o=t[1];if(o=='%'){i++;a=['p',a];continue;}const p=bp(o);if(!p||p<=b)break;i++;a=['b',o,a,pr(p)];}
return a;}
return pr(0);}
const EM=-22091616e5;
function H(text){
const cells=[],fs=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=cc(ref),x={c,r,ref};
if(s[0]==='='){x.a=G(s.slice(1));fs.push(x);}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cells[r<<5|c]=x;}
const deps=new Map();
for(const x of fs){const st=[x.a],g=[];while(st.length){const n=st.pop();if(n[0]=='g')g.push(n);else for(const y of n)if(Array.isArray(y))st.push(...(typeof y[0]=='string'?[y]:y));}const o=new Set();for(const q of g)for(const y of fs)if(y.c>=q[1]&&y.c<=q[3]&&y.r>=q[2]&&y.r<=q[4])o.add(y);deps.set(x,[...o]);}
const circ=new Set();
for(const x of fs){const s=new Set,q=[...deps.get(x)];let h=0;while(q.length){const w=q.pop();if(w==x){h=1;break}if(s.has(w))continue;s.add(w);q.push(...deps.get(w))}if(h)circ.add(x);}
const $=(c,r)=>{const x=cells[r<<5|c];if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return{e:'#CIRC!'};if(x.v==undefined){try{x.v=V(x.a)??0;}catch(e){x.v=e;if(!E(e))throw e;}}return x.v;};
const Z=(c,r)=>{const v=$(c,r);if(E(v))throw v;return v;};
let NTR=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/,m;
const N=v=>typeof v=='number'?v:v===null?0:E(v)?X(v.e):typeof v=='boolean'?+v:(m=NTR.exec(v))?+m[1]/(m[5]?100:1):X('#VALUE!');
const T=v=>typeof v=='string'?v:v===null?'':E(v)?X(v.e):typeof v=='boolean'?v?'TRUE':'FALSE':''+(v?+v.toPrecision(15):0);
const B=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!=0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:X('#VALUE!');
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=(a,b)=>a===null?(typeof b=='number'?0:typeof b=='string'?'':false):a;
const d=(a,b)=>{a=z(a,b);b=z(b,a);const x=rk(a),y=rk(b);if(x!=y)return x-y;if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0;};
const R=n=>n[0]=='g'?n.slice(1,5):null;
const C=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push($(c,r));return o;};
const U=a=>{const o=[];for(const x of a){const q=R(x);if(q){for(const v of C(q)){if(E(v))throw v;if(typeof v=='number')o.push(v);}}else o.push(N(V(x)));}return o;};
const L=(v,l,t)=>{let h=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||E(x)||typeof x!=typeof v)continue;const o=d(x,v);if(t==0){if(o==0)return k}else if(o*t<=0)h=k;else break;}return h;};
const Y=x=>isFinite(x)?x:X('#NUM!');
const K=(a,l,h)=>{if(a.length<l||a.length>h)X('#VALUE!');};
const W=x=>Math.trunc(N(V(x)));
const A=(a,k)=>{const x=U(a);let s=k>1?(x[0]??0):0;for(const v of x)s=k<2?s+v:k==2?v<s?v:s:v>s?v:s;return k>1?s:k?x.length?Y(s/x.length):X('#DIV/0!'):Y(s);};
const F={
SUM:a=>A(a,0),AVERAGE:a=>A(a,1),MIN:a=>A(a,2),MAX:a=>A(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q)for(const v of C(q))typeof v=='number'&&n++;else{const v=_(x);if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NTR.test(v))n++;}}return n;},
IF:a=>{K(a,2,3);const c=B(V(a[0]));return c?V(a[1]):a.length==3?V(a[2]):false;},
VLOOKUP:a=>{K(a,3,4);const v=V(a[0]);if(v===null)X('#N/A');const q=R(a[1]);if(!q)X('#VALUE!');const c=W(a[2]),p=a.length==4?B(V(a[3])):true;if(c<1)X('#VALUE!');if(c>q[2]-q[0]+1)X('#REF!');const k=L(v,C([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)X('#N/A');return Z(q[0]+c-1,q[1]+k);},
INDEX:a=>{K(a,2,3);const q=R(a[0]);if(!q)X('#VALUE!');let r=W(a[1]),c=1;if(a.length==3)c=W(a[2]);else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)X('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)X('#REF!');return Z(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{K(a,2,3);const v=V(a[0]);if(v===null)X('#N/A');const q=R(a[1]);if(!q)X('#VALUE!');let t=1;if(a.length==3)t=Math.sign(W(a[2]));if(q[1]!=q[3]&&q[0]!=q[2])X('#N/A');const k=L(v,C(q),t);return k<0?X('#N/A'):k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=R(x);for(const v of q?C(q):[V(x)])s+=T(v);}return s;},
LEFT:a=>S(a,1),RIGHT:a=>S(a,0),
LEN:a=>{K(a,1,1);return T(V(a[0])).length;},
DATE:a=>{K(a,3,3);const y=W(a[0]),m=W(a[1]),d=W(a[2]);if(y<1900||y>9999)X('#NUM!');const o=y*12+m-1,dt=new Date(0);dt.setUTCFullYear(0,o,1);const s=(dt-EM)/864e5+d-1;return s>=61&&s<=2958465?s:X('#NUM!');},
YEAR:a=>P(a,0),MONTH:a=>P(a,1),DAY:a=>P(a,2)};
function S(a,l){K(a,1,2);const t=T(V(a[0])),n=a.length==2?W(a[1]):1;if(n<0)X('#VALUE!');return l?t.slice(0,n):!n?'':t.slice(-n);}
function P(a,k){K(a,1,1);const n=W(a[0]);if(n<61||n>2958465)X('#NUM!');const d=new Date(EM+n*864e5);return+d.toJSON().slice(0,10).split('-')[k];}
function _(n){try{return V(n)}catch(e){if(E(e))return e;throw e}}
function V(n){switch(n[0]){
case'l':return n[1];
case'g':return n[5]||n[1]!=n[3]||n[2]!=n[4]?X('#VALUE!'):Z(n[1],n[2]);
case'w':return X('#NAME?');
case'u':return n[1]=='+'?V(n[2]):-N(V(n[2]))||0;
case'p':return N(V(n[1]))/100;
case'f':return(F[n[1]]||X('#NAME?'))(n[2]);
case'b':return D(n[1],_(n[2]),_(n[3]));}}
function D(op,a,b){
if(op=='&')return T(a)+T(b);
if('<=>'.includes(op[0])){if(E(a))throw a;if(E(b))throw b;const o=d(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=N(a),y=N(b),r={'+':x+y,'-':x-y,'*':x*y}[op];if(r!=undefined)return Y(r);if(op=='/')return y?Y(x/y):X('#DIV/0!');if(!x&&!y)X('#NUM!');if(!x&&y<0)X('#DIV/0!');const p=x**y;return p!=p?X('#NUM!'):Y(p);}
const J=v=>E(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v);
return fs.map(x=>x.ref+'\t'+J($(x.c,x.r))+'\n').join('');
}
for(const id of f.readdirSync(I).sort()){const p=O+'/'+id;f.mkdirSync(p,{recursive:true});f.writeFileSync(p+'/values.txt',H(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
