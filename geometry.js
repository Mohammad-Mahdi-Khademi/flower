const {sin,cos,PI}=Math, tau=2*PI
let seed=118
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function smooth(x){x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
const stars=Array.from({length:360},()=>[rand(),rand(),rand()])
const particles=[]
function add(data){
 particles.push({...data,id:particles.length%118,x0:rand()*4-2,y0:rand()*3-1.5,start:rand()**1.65*5.2,light:rand()})
}
// Cylindrical stem and two tapering leaves
for(let i=0;i<1400;i++){
 let a=i*tau/10+Math.floor(i/10)*.03,y=Math.floor(i/10)/85
 add({a,r:.046,y:-y,green:true})
}
for(let j=0;j<2;j++)for(let i=0;i<500;i++){
 let u=i/500,v=rand()*2-1
 add({a:j*PI+.4+v*.45*(1-u),r:.04+.73*u,y:-.88-j*.31+.31*u+.07*sin(PI*u)*(1-v*v),green:true})
}
// Each petal is a curved sheet sampled along radial rows.
for(let layer=0;layer<5;layer++){
 const petals=9-layer, L=layer/4
 for(let p=0;p<petals;p++){
 const base=tau*p/petals+layer*2.4, size=(1-.64*L)*(.94+.1*rand())
 const rows=22,cols=26
 for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
 const index=layer*9-layer*(layer-1)/2+p
 if(row===0 && col<(index<24?7:6))continue
 const u=sin(1.54*(row+.4+rand()*.2)/rows),v=(col+rand()*.35)/cols*2-1
 const edge=1-.18*v*v+.024*sin(9*v+base)+.012*sin(18*v)
 const a=base+v*4.1/petals+.94*u
 const r=size*u*edge*(1-.09*u**9)
 const y=.035+u*(.18+.33*L)+size*(.18*sin(PI*u)-.15*u**5+.28*v*v*u+.12*sin(base*5)*u+.042*sin(6*v+base)*u**3)
 add({a,r,y,u,L,br:(.08+.39*sin(2.85*u)+.09*u)*(1-.73*L)*edge,by:u*(1.17+.12*L)*edge})
 }
 }
}

export {particles,stars,smooth}
