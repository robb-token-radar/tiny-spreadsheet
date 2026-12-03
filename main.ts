import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const E=c=>({e:c}),isE=v=>v!==null&&typeof v==='object'&&'e' in v,M=Math;
const isN=v=>typeof v==='number',isS=v=>typeof v==='string',isB=v=>typeof v==='boolean';
const[D,V,R,N,A,U,C]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(E);
const P='TRUE',Q='FALSE',Z=[0,'',false];
const fin=x=>isFinite(x)?x:U,cnt=(a,lo,hi)=>a.length>=lo&&a.length<=hi;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function ps(src){
let m=TR.exec(src);
const adv=()=>{m=TR.exec(src);},op=v=>m?.[5]===v;
const prim=()=>{const t=m;adv();
if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);return['g',[M.min(p[0],q[0]),M.min(p[1],q[1]),M.max(p[0],q[0]),M.max(p[1],q[1])],p===q];}
if(t[4]){const w=t[4].toUpperCase(),args=[];if(!op('('))return['m',w];for(adv();!op(')');op(',')&&adv())args.push(ex(1));adv();return['f',w,args];}
const e=ex(1);adv();return e;};
const un=()=>{if(op('-')||op('+')){const o=m[5];adv();return['u',o,un()];}let a=prim();while(op('%')){adv();a=['%',a];}return a;};
const L={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const ex=mn=>{let a=un();while(m&&(m[5]in L)&&L[m[5]]>=mn){const o=m[5];adv();a=['b',o,a,ex(L[o]+1)];}return a;};
return ex(1);
}
let grid,circ;
function cv(c,r){const x=grid.get(r*32+c);if(!x||!x.f)return x?x.v:null;if(circ.has(x))return C;if(x.v===undefined){const v=ev(x.a);x.v=v===null?0:v;}return x.v;}
function co(v,k){if(isE(v))return v;if(v===null)return Z[k];if(k===0){if(isN(v)||isB(v))return+v;const m=NT.exec(v);if(!m)return V;return m[2]==='%'?+m[1]/100:+m[1];}if(k===1){if(isS(v))return v;if(isB(v))return v?P:Q;return''+ +v.toPrecision(15);}if(isB(v))return v;if(isN(v))return v!==0;const u=v.toUpperCase();return u===P?true:u===Q?false:V;}
const rk=v=>isN(v)?0:isS(v)?1:2;
function od(a,b){a=a===null?Z[rk(b)]:a;b=b===null?Z[rk(a)]:b;const ra=rk(a),rb=rk(b);return ra!==rb?ra-rb:ra===1?(a.toLowerCase()<b.toLowerCase()?-1:a.toLowerCase()>b.toLowerCase()?1:0):a-b;}
const rc=n=>n[0]==='g'?n[1]:null;
function cs(q){const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];)o.push(cv(c++,r));return o;}
function ns(a){const o=[];for(const x of a)for(const v of rc(x)?cs(rc(x)):[co(ev(x),0)]){if(isE(v))return v;if(isN(v))o.push(v);}return o;}
function lk(v,l,t){const kv=rk(v);let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==kv)continue;const o=od(x,v);if(t===0?o===0:t===1?o<=0:o>=0){if(t===0)return k;f=k;}else if(t)break;}return f;}
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='g')return n[2]?cv(n[1][0],n[1][1]):V;if(k==='m')return n[1]===P?true:n[1]===Q?false:N;if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=co(v,0);return isE(x)?x:-x;}if(k==='%'){const x=co(ev(n[1]),0);return isE(x)?x:x/100;}if(k==='f'){try{return F[n[1]]?F[n[1]](n[2]):N;}catch(e){return e;}}return bn(n[1],ev(n[2]),ev(n[3]));}
function bn(op,a,b){
if(op==='&'){const s=co(a,1);if(isE(s))return s;const t=co(b,1);return isE(t)?t:s+t;}
if('=<>'.includes(op[0])){if(isE(a))return a;if(isE(b))return b;const o=od(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=co(a,0);if(isE(x))return x;
const y=co(b,0);if(isE(y))return y;
const r=op==='+'?x+y:op==='-'?x-y:op==='*'?x*y:op==='/'?(y===0?D:x/y):x===0?(y===0?U:y<0?D:0):M.pow(x,y);
return isE(r)?r:isNaN(r)?U:fin(r);
}
const EP=-2209161600000,MS=86400000;
const wa=n=>{const v=co(ev(n),0);if(isE(v))throw v;return M.trunc(v);};
const vp=a=>{const v=ev(a[0]);if(isE(v))throw v;if(v===null)throw A;const q=rc(a[1]);if(!q)throw V;return[v,q];};
function sd(a,l){if(!cnt(a,1,2))throw V;const t=co(ev(a[0]),1);if(isE(t))throw t;const n=a[1]?wa(a[1]):1;if(n<0)throw V;return l?t.slice(0,n):t.slice(M.max(0,t.length-n));}
function pt(a,k){if(!cnt(a,1,1))throw V;let n=co(ev(a[0]),0);if(isE(n))throw n;n=M.floor(n);if(n<61||n>2958465)throw U;const d=new Date(EP+n*MS);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
function ag(a,m){const x=ns(a);if(isE(x))return x;let s=0;for(const n of x)s+=n;return m===0?fin(s):m===1?(x.length?fin(s/x.length):D):x.length?(m===2?M.min(...x):M.max(...x)):0;}
const F={
SUM(a){return ag(a,0);},
AVERAGE(a){return ag(a,1);},
MIN(a){return ag(a,2);},
MAX(a){return ag(a,3);},
COUNT(a){let n=0;for(const x of a){const q=rc(x);if(q)for(const v of cs(q))n+=isN(v);else{const v=ev(x);n+=isN(v)||isB(v)||isS(v)&&!isE(co(v,0));}}return n;},
IF(a){if(!cnt(a,2,3))throw V;const c=co(ev(a[0]),2);if(isE(c))throw c;return c?ev(a[1]):a[2]?ev(a[2]):false;},
VLOOKUP(a){if(!cnt(a,3,4))throw V;const[v,q]=vp(a),col=wa(a[2]);const ap=a[3]?co(ev(a[3]),2):true;if(isE(ap))throw ap;if(col<1||col>q[2]-q[0]+1)throw col<1?V:R;const k=lk(v,cs([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?A:cv(q[0]+col-1,q[1]+k);},
INDEX(a){if(!cnt(a,2,3))throw V;const q=rc(a[0]);if(!q)throw V;let row=wa(a[1]),col=1;const h=q[3]-q[1]+1,w=q[2]-q[0]+1;if(a[2])col=wa(a[2]);else if(h===1&&w>1){col=row;row=1;}if(row<1||col<1||row>h||col>w)throw row<1||col<1?V:R;return cv(q[0]+col-1,q[1]+row-1);},
MATCH(a){if(!cnt(a,2,3))throw V;const[v,q]=vp(a),t=a[2]?M.sign(wa(a[2])):1;if(q[1]!==q[3]&&q[0]!==q[2])throw A;const k=lk(v,cs(q),t);return k<0?A:k+1;},
CONCAT(a){let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=co(v,1);if(isE(t))return t;s+=t;}}return s;},
LEFT(a){return sd(a,true);},
RIGHT(a){return sd(a,false);},
LEN(a){if(!cnt(a,1,1))throw V;const t=co(ev(a[0]),1);if(isE(t))throw t;return t.length;},
DATE(a){if(!cnt(a,3,3))throw V;const p=a.map(x=>wa(x));if(p[0]<1900||p[0]>9999)throw U;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/MS;return s>=61&&s<=2958465?s:U;},
YEAR(a){return pt(a,0);},
MONTH(a){return pt(a,1);},
DAY(a){return pt(a,2);},
};
const kn=s=>s[0]==="'"?s.slice(1):s===P||s===Q?s===P:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
function gx(x,st){const walk=[x.a];while(walk.length){const n=walk.pop(),k=n[0];if(k==='g'){const q=n[1];for(const y of grid.values())if(y.f&&y.c>=q[0]&&y.c<=q[2]&&y.r>=q[1]&&y.r<=q[3])st.push(y);}else if(k==='b')walk.push(n[2],n[3]);else if(k==='f')walk.push(...n[2]);else if(k==='u'||k==='%')walk.push(n[k==='u'?2:1]);}}
function bd(cells){
grid=new Map();
for(const cell of cells){const f=cell.s[0]==='=';grid.set(cell.r*32+cell.c,{c:cell.c,r:cell.r,f,a:f?ps(cell.s.slice(1)):null,v:f?undefined:kn(cell.s)});}
circ=new Set();
for(const x of grid.values()){if(!x.f)continue;const seen=new Set(),st=[];gx(x,st);while(st.length){const y=st.pop();if(y===x){circ.add(x);break;}if(!seen.has(y)){seen.add(y);gx(y,st);}}}
}
for(const id of fs.readdirSync(I)){
const cells=[];
for(const line of fs.readFileSync(`${I}/${id}/workbook.txt`,'utf8').split('\n')){if(!line)continue;const t=line.indexOf('\t'),ref=line.slice(0,t);cells.push({ref,c:ref.charCodeAt(0)-64,r:+ref.slice(1),s:line.slice(t+1)});}
bd(cells);
const out=[];
for(const cell of cells)if(cell.s[0]==='='){const v=cv(cell.c,cell.r);out.push(cell.ref+'\t'+(isE(v)?v.e:isB(v)?(v?P:Q):isS(v)?JSON.stringify(v):v===null?'0':String(v)));}
fs.mkdirSync(`${O}/${id}`,{recursive:true});
fs.writeFileSync(`${O}/${id}/values.txt`,out.length?out.join('\n')+'\n':'');
}
