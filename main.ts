import{readdirSync as a,readFileSync as b,writeFileSync as c,mkdirSync as d}from'node:fs';
import{join as e}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',T0=Date.now(),TOTAL=55000;
let D=0;
function S(l,c){
 let L=l.length,k=c.length,W=L+1;
 let E=[0],F=[0];
 for(let i=0;i<L;i++)E[i+1]=E[i]+(l[i]==2),F[i+1]=F[i]+(l[i]==1);
 let nE=(x,y)=>E[y]-E[x]<1,nF=(x,y)=>F[y]-F[x]<1;
 let A=new Uint8Array((k+1)*W),B=new Uint8Array((k+1)*(L+2));
 for(let i=0;i<=L;i++)A[i]=nF(0,i),B[k*(L+2)+i]=nF(i,L);
 for(let j=1;j<=k;j++){
  let n=c[j-1];
  for(let i=1;i<=L;i++){
   let o=A[j*W+i-1]&&l[i-1]!=1,s=i-n;
   if(!o&&s>=0&&nE(s,i))o=j<2?A[s]:s>0&&l[s-1]!=1&&A[(j-1)*W+s-1];
   A[j*W+i]=o?1:0;
  }
 }
 if(!A[k*W+L])return 0;
 for(let j=k-1;j>=0;j--){
  let n=c[j];
  for(let i=L-1;i>=0;i--){
   let o=l[i]!=1&&B[j*(L+2)+i+1],t=i+n;
   if(!o&&t<=L&&nE(i,t))o=j==k-1?B[k*(L+2)+t]:t<L&&l[t]!=1&&B[(j+1)*(L+2)+t+1];
   B[j*(L+2)+i]=o?1:0;
  }
 }
 let o=new Int8Array(L),v=new Uint8Array(L),m=new Int32Array(L+1),r=0;
 for(let x=0;x<L;x++)if(l[x]!=1)for(let j=0;j<=k;j++)if(A[j*W+x]&&B[j*(L+2)+x+1]){v[x]=1;break}
 for(let j=0;j<k;j++){
  let n=c[j];
  for(let s=0;s+n<=L;s++){
   if(!nE(s,s+n))continue;
   let q=j?s>0&&l[s-1]!=1&&A[j*W+s-1]:A[s];
   if(!q)continue;
   let t=s+n,z=j==k-1?B[k*(L+2)+t]:t<L&&l[t]!=1&&B[(j+1)*(L+2)+t+1];
   if(!z)continue;
   m[s]++,m[t]--;
  }
 }
 for(let x=0;x<L;x++){
  r+=m[x];
  let p=r>0,q=v[x];
  if(!p&&!q)return 0;
  o[x]=p&&q?0:p?1:2;
 }
 return o;
}
function G(g,W,H,R,C,dr,dc){
 for(let mo=1;mo;){
  mo=0;
  for(let y=0;y<H;y++){
   if(!dr[y])continue;
   dr[y]=0;
   let u=0;
   for(let x=0;x<W;x++)if(!g[y*W+x])u++;
   if(!u)continue;
   let b=new Int8Array(W);
   for(let x=0;x<W;x++)b[x]=g[y*W+x];
   let o=S(b,R[y]);
   if(!o)return -1;
   for(let x=0;x<W;x++)if(o[x]!=b[x]){g[y*W+x]=o[x];dc[x]=1;mo=1;}
  }
  for(let x=0;x<W;x++){
   if(!dc[x])continue;
   dc[x]=0;
   let u=0;
   for(let y=0;y<H;y++)if(!g[y*W+x])u++;
   if(!u)continue;
   let b=new Int8Array(H);
   for(let y=0;y<H;y++)b[y]=g[y*W+x];
   let o=S(b,C[x]);
   if(!o)return -1;
   for(let y=0;y<H;y++)if(o[y]!=b[y]){g[y*W+x]=o[y];dr[y]=1;mo=1;}
  }
 }
 for(let i=0;i<g.length;i++)if(!g[i])return 0;
 return 1;
}
function V(g,W,H){
 let best=-1,bn=1e9;
 for(let y=0;y<H;y++){
  let n=0,f=-1;
  for(let x=0;x<W;x++)if(!g[y*W+x]){n++;if(f<0)f=y*W+x;}
  if(n&&n<bn){bn=n;best=f;}
 }
 for(let x=0;x<W;x++){
  let n=0,f=-1;
  for(let y=0;y<H;y++)if(!g[y*W+x]){n++;if(f<0)f=y*W+x;}
  if(n&&n<bn){bn=n;best=f;}
 }
 return best;
}
function P(g,W,H,R,C){
 for(let mo=1;mo;){
  mo=0;
  for(let cell=0;cell<g.length;cell++){
   if(g[cell])continue;
   if(Date.now()>D)return 0;
   let A=g.slice(),B=g.slice();
   A[cell]=1;B[cell]=2;
   let ra=new Uint8Array(H),ca=new Uint8Array(W),rb=new Uint8Array(H),cb=new Uint8Array(W);
   ra[(cell/W)|0]=1;ca[cell%W]=1;rb[(cell/W)|0]=1;cb[cell%W]=1;
   let sa=G(A,W,H,R,C,ra,ca),sb=G(B,W,H,R,C,rb,cb);
   if(sa==1){g.set(A);return 1;}
   if(sb==1){g.set(B);return 1;}
   if(sa==-1&&sb==-1)return -1;
   if(sa==-1){g.set(B);mo=1;break;}
   if(sb==-1){g.set(A);mo=1;break;}
   let ch=0;
   for(let i=0;i<g.length;i++)if(!g[i]&&A[i]&&A[i]==B[i]){g[i]=A[i];ch=1;}
   if(ch){
    let dr=new Uint8Array(H).fill(1),dc=new Uint8Array(W).fill(1);
    let s=G(g,W,H,R,C,dr,dc);
    if(s==1)return 1;
    if(s==-1)return -1;
    mo=1;break;
   }
  }
 }
 return 0;
}
function search(g,W,H,R,C,dr,dc){
 let s=G(g,W,H,R,C,dr,dc);
 if(s==1)return g;
 if(s==-1||Date.now()>D)return 0;
 s=P(g,W,H,R,C);
 if(s==1)return g;
 if(s==-1||Date.now()>D)return 0;
 let cell=V(g,W,H);
 for(let v of[1,2]){
  let g2=g.slice();g2[cell]=v;
  let r2=new Uint8Array(H),c2=new Uint8Array(W);
  r2[(cell/W)|0]=1;c2[cell%W]=1;
  let r=search(g2,W,H,R,C,r2,c2);
  if(r)return r;
 }
 return 0;
}
const ids=a(I).sort((x,y)=>{
 const dx=b(e(I,x,'puzzle.txt'),'utf8').split('\n')[0].split(' ').map(Number);
 const dy=b(e(I,y,'puzzle.txt'),'utf8').split('\n')[0].split(' ').map(Number);
 return Math.max(dx[0],dx[1])-Math.max(dy[0],dy[1]);
});
ids.forEach((id,idx)=>{
 const t=b(e(I,id,'puzzle.txt'),'utf8').trim().split('\n');
 const[W,H]=t[0].split(' ').map(Number);
 const cl=x=>x.trim()=='0'?[]:x.trim().split(/\s+/).map(Number);
 const R=t.slice(1,1+H).map(cl),C=t.slice(1+H,1+H+W).map(cl);
 let g=new Int8Array(W*H);
 let dr=new Uint8Array(H).fill(1),dc=new Uint8Array(W).fill(1);
 let mx=Math.max(W,H);
 let budget=mx<=30?5000:mx<=50?35000:3000;
 let remaining=TOTAL-(Date.now()-T0);
 D=Date.now()+Math.min(budget,Math.max(1000,remaining-2000));
 let r=search(g,W,H,R,C,dr,dc);
 if(!r)r=g;
 d(e(O,id),{recursive:true});
 let out=[];
 for(let y=0;y<H;y++){
  let s='';
  for(let x=0;x<W;x++)s+=r[y*W+x]==1?'#':'.';
  out.push(s);
 }
 c(e(O,id,'solution.txt'),out.join('\n')+'\n');
});
