import f from'node:fs';
let e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
f.readdirSync(I).forEach(id=>{
let t=f.readFileSync(I+'/'+id+'/puzzle.txt','utf8').split('\n'),u=x=>x=='0'?[]:x.split(' ').map(Number),[W,H]=u(t[0]),R=t.slice(1,1+H).map(u),C=t.slice(1+H).map(u),g=Array(H).fill('.'.repeat(W)),P=l=>{
let r=[];
(function F(j,p,s){
if(j==l.length)return r.push(s.slice(0,W).padEnd(W,'.'));
for(let t=p;t+l[j]<=W&&r.length<=2e4;t++)F(j+1,t+l[j]+1,s+'.'.repeat(t-p)+'#'.repeat(l[j])+'.');
})(0,0,'');
return r.length>2e4?[]:r;
},A=R.map(P),Q=(y,G)=>{
if(y>=H)return G;
L:for(let p of A[y]){
for(let x=0;x<W;x++){
let j=0,n=0;
for(let i=0;i<=y;i++){
let c=i<y?G[i][x]:p[x];
if(c=='#')n++;
else if(n){if(n-C[x][j])continue L;j++;n=0}
if(n>C[x][j])continue L;
}
}
G[y]=p;
let s=Q(y+1,G);
if(s)return s;
}
return 0;
},r=Q(0,[]);
g=r||g;
f.mkdirSync(O+'/'+id,{recursive:true});
f.writeFileSync(O+'/'+id+'/solution.txt',g.join('\n'));
});
