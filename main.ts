import fs from'fs'
let EO='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}))
let S=i=>{throw EO[i]},Y=x=>isFinite(x)?x:S(5),R=v=>'nsb'.indexOf((typeof v)[0]),D=v=>[0,'',false][R(v)]
let V,F,M,J,Z,p,h='push',z='length',IP='/input/',OP='/output/'
let CL=x=>[x.charCodeAt(0)-64,+x.slice(1)]
let TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy
let PV=o=>[1,1,1,2,3,3,4,4,5]['=<>&+-*/^'.indexOf(o[0])]??6
let FT={SUM:'G(0,[%])',AVERAGE:'G(1,[%])',MIN:'G(2,[%])',MAX:'G(3,[%])',CONCAT:'G(4,[%])',COUNT:'G(5,[%])',VLOOKUP:'H(0,[%])',INDEX:'H(1,[%])',MATCH:'H(2,[%])',LEN:'LN([%])',DATE:'DT([%])',LEFT:'E([%],1)',RIGHT:'E([%],0)',YEAR:'PT([%],0)',MONTH:'PT([%],1)',DAY:'PT([%],2)'}
let FG=(w,A)=>{let t=FT[w];return t?t.replace('%',A.map(a=>(t[0]=='G'?'()=>':'')+a[1]).join(',')):'S(3)'}
let I=(c,a,b)=>Bo(c())?a():b()
let P=m=>{let l=U();while(p<Z[z]){let o=Z[p];if(typeof o!='string'||!'=<>&+-*/^'.includes(o[0])||PV(o)<m)break;p++;let r=P(PV(o)+1),j='+-*/^'.includes(o)?`O('${o}',N(${l[0]}),()=>${r[0]})`:`B('${o}',${l[0]},${r[0]})`;l=[j,j]}return l}
let U=()=>{let t=Z[p];if(t=='-'||t=='+'){p++;let a=U();if(t=='+')return[a[0],a[0]];let j=`A(${a[0]},0)`;return[j,j]}
t=Z[p++];let a
if(t=='('){a=P(1);p++}
else if(Array.isArray(t)){if(t[0]=='W'){if(Z[p]=='('){p++;let A=[];while(Z[p]!=')'){A[h](P(1));Z[p]==','&&p++}p++;if(t[1]=='IF'){let j=A[z]<2?'S(1)':`I(()=>${A[0][0]},()=>${A[1][0]},()=>${A[2]?A[2][0]:'false'})`;a=[j,j]}else{let j=FG(t[1],A);a=[j,j]}}else a=['S(3)','S(3)']}else a=t}
else{let j=t+'';a=[j,j]}
while(Z[p]=='%'){p++;let j=`A(${a[0]},1)`;a=[j,j]}return a}
let CP=src=>{Z=[];M=[];TK.lastIndex=0;let m
while(m=TK.exec(src)){
if(m[1])Z[h](+m[1])
else if(m[2])Z[h](JSON.stringify(m[2].slice(1,-1).replace(/""/g,'"')))
else if(m[3]){let[u,v]=m[3].replace(/\$/g,'').split(':');let A=CL(u);if(v===undefined){let k=A[1]*32+A[0];Z[h]([`C(${k})`,`[${k}]`]);k in F&&M[h](k)}else{let B=CL(v),q=[A[0],A[1],B[0],B[1]];Z[h](['S(1)',`[${q}]`]);for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){let kk=r*32+c;kk in F&&M[h](kk)}}}
else if(m[4]){let w=m[4].toUpperCase();Z[h](w=='TRUE'||w=='FALSE'?w.toLowerCase():['W',w])}
else Z[h](m[5])}
p=0;return P(1)[0]}
let L=(v,m)=>{let r=R(v);return m==0?r==0?v:v==null?0:r==2?v?1:0:(v=/^\s*([+-]?(\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i.exec(v),v?+v[1]/(v[3]?100:1):S(1)):m==1?r==1?v:v==null?'':r==2?v?'TRUE':'FALSE':v==0?'0':''+ +v.toPrecision(15):r==2?v:v==null?false:r==0?v!=0:(v=v.toUpperCase(),v=='TRUE'?true:v=='FALSE'?false:S(1))}
let N=v=>L(v,0),T=v=>L(v,1),Bo=v=>L(v,2),TN=v=>{try{return N(v),1}catch{return 0}}
let OR=(a,b)=>{if(a==null)a=D(b);if(b==null)b=D(a);let d=R(a)-R(b);return d||(R(a)==1&&(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b))}
let B=(o,a,b)=>{if(o=='&')return T(a)+T(b);let d=OR(a,b);return d<0?o[0]=='<':d>0?o[0]=='>'||o=='<>':o=='='||o[z]>1&&o!='<>'}
let O=(o,x,b)=>{let y=N(b());return o=='/'&&!y||o=='^'&&!x&&y<0?S(0):Y(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?x/y:x?Math.pow(x,y):y?0:NaN)}
let A=(v,m)=>(v=N(v),m?v/100:v?-v:0)
let X=v=>Math.trunc(N(W(v)))
let W=v=>Array.isArray(v)?v[z]<2?C(v[0]):S(1):v
let Q=v=>Array.isArray(v)?v[z]<2?[v[0]&31,v[0]>>5,v[0]&31,v[0]>>5]:v:null
let RE=(q,f,s)=>{for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){let v;try{v=C(r*32+c)}catch(e){if(s)continue;throw e}f(v)}}
let LK=(v,q,t)=>{let f=-1,k=0;for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){let x;try{x=C(r*32+c)}catch(e){x=null}if(x!=null&&R(x)==R(v)){let o=OR(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else return f}k++}return f}
let G=(m,A)=>{let x=[];for(let t of A){let a;try{a=t()}catch(e){if(m==5)continue;throw e}let q=Q(a);if(q)RE(q,v=>{m<4?R(v)==0&&x[h](v):m==4?x[h](T(v)):R(v)==0&&x[h](1)},m==5);else if(m<4)x[h](N(W(a)));else if(m==4)x[h](T(W(a)));else{let r=R(a);if(r==0||r==2||r==1&&TN(a))x[h](1)}}
if(m<2){let t=x.reduce((s,v)=>s+v,0);return m?x[z]?Y(t/x[z]):S(0):Y(t)}
if(m<4)return x.reduce((s,v)=>m==2?v<s?v:s:v>s?v:s,x[0]??0)
return m==4?x.join(''):x[z]}
let H=(m,A)=>{let q,v
if(m==1){q=Q(A[0]);if(!q)S(1)}else{v=W(A[0]);if(v==null)S(4);q=Q(A[1]);if(!q)S(1)}
if(m==2){let t=A[2]===undefined?1:Math.sign(X(A[2])),k=LK(v,q,t);if(k<0)S(4);return k+1}
let r,c
if(m==0){c=X(A[2]);let ap=A[3]===undefined?true:Bo(W(A[3]));if(c<1)S(1);if(c>q[2]-q[0]+1)S(2);r=LK(v,[q[0],q[1],q[0],q[3]],ap?1:0);if(r<0)S(4);r++}
else{r=X(A[1]);c=A[2]===undefined?1:X(A[2]);if(r<1||c<1)S(1);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)S(2)}
return C((q[1]+r-1)*32+q[0]+c-1)}
let TA=A=>T(W(A[0]))
let E=(A,l)=>{let t=TA(A),n=A[1]===undefined?1:W(A[1]);return l?t.slice(0,n):n?t.slice(-n):''}
let LN=A=>TA(A)[z]
let DT=A=>{let a=X(A[0]),b=X(A[1]),c=X(A[2]);return a<1900?S(5):new Date(0).setUTCFullYear(a,b-1,c)/864e5+25569}
let PT=(A,k)=>{let v=new Date((Math.floor(N(W(A[0])))-25569)*864e5);return[v.getUTCFullYear(),v.getUTCMonth()+1,v.getUTCDate()][k]}
let C=k=>{let v=V[k];if(v?.e)throw v;if(k in V)return v;if(F[k]===undefined)return null;if(J[k])throw EO[6];try{return V[k]=(v=F[k]())==null?0:v}catch(e){throw V[k]=e}}
let K=x=>x[0]=="'"?x.slice(1):x=='TRUE'?true:x=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(x)?+x:x
let FM=k=>{try{let v=C(k);return R(v)==2?v?'TRUE':'FALSE':R(v)==1?JSON.stringify(v):''+v}catch(e){return e.e}}
for(let id of fs.readdirSync(IP)){V={};F={};let fl=[],DPs={}
for(let ln of fs.readFileSync(IP+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;let[rf,ct]=ln.split('\t'),k=+rf.slice(1)*32+rf.charCodeAt(0)-64;ct[0]=='='?(F[k]=ct.slice(1),fl[h]([rf,k])):V[k]=K(ct)}
for(let kk in F){F[kk]=eval('()=>('+CP(F[kk])+')');DPs[kk]=M}
J={};for(let kk in F){let sn={},st=[...DPs[kk]];while(st[z]){let g=st.pop();if(g==kk){J[kk]=1;break}sn[g]||(sn[g]=1,st[h](...DPs[g]))}}
fs.mkdirSync(OP+id,{recursive:true});fs.writeFileSync(OP+id+'/values.txt',fl.map(([rf,kk])=>rf+'\t'+FM(kk)+'\n').join(''))}
