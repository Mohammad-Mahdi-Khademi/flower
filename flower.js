import {particles,stars,smooth} from './geometry.js'
const {sin,cos,PI}=Math
const scene=document.querySelector('canvas')
const gl=scene.getContext('webgl2',{alpha:true,antialias:false,powerPreference:'high-performance'})
async function start(){
 if(!gl)throw Error('WebGL 2 unavailable')
 const atlas=document.querySelector('#atlas')
 
 if(!atlas.complete)await new Promise((ok,fail)=>{atlas.onload=ok;atlas.onerror=fail})
 const program=gl.createProgram()
 function attach(type,source){
  const shader=gl.createShader(type)
  gl.shaderSource(shader,source)
  gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(program,shader)
 }
 attach(gl.VERTEX_SHADER,`#version 300 es
 layout(location=0) in vec4 shape;
 layout(location=1) in vec4 bud;
 layout(location=2) in vec4 scatter;
 uniform vec4 camera;
 uniform vec4 screen;
 uniform float closeup;
 out vec2 uv;
 out vec4 tint;
 const vec3 inks[7]=vec3[7](vec3(192,53,100),vec3(237,82,125),vec3(255,130,160),vec3(255,182,191),vec3(255,224,217),vec3(58,165,124),vec3(135,239,180));
 void main(){
  float age=camera.x-scatter.z;
  if(age<0.){gl_Position=vec4(2.,2.,0.,1.);return;}
  bool green=bud.z<0.;
  float u=shape.w;
  float f=smoothstep(0.,1.35,age);
  float k=green?1.:smoothstep(4.85,7.25,camera.x-2.*bud.z);
  vec2 ry=mix(bud.xy,shape.yz,k);
  float r=ry.x,y=ry.y-camera.w;
  float a=shape.x+camera.y+(1.-f)*2.,sa=sin(a),ca=cos(a);
  float p=3.6/(3.6-r*sa*screen.z-y*screen.w);
  vec2 pos=mix(scatter.xy,vec2(r*ca,r*sa*screen.w-y*screen.z)*p,f);
  float size=(green?.033:.097)*p*(2.3-1.3*f);
  float rot=f*(green?.12*ca:atan(sa*screen.w-(1.-k)*1.6+k*(u-.53)*1.85,ca));
  vec2 corner=vec2(gl_VertexID&1,gl_VertexID>>1);
  uv=(vec2(mod(bud.w,8.),floor(bud.w/8.))+corner)/vec2(8.,16.);
  float fit=green?.71*min(1.,1.1*abs(sa)+.08):1.;
  vec2 local=(corner-.5)*size*vec2(1.3*fit,.325);
  float c=cos(rot),s=sin(rot);
  pos+=mat2(c,s,-s,c)*local;
  gl_Position=vec4(pos*camera.z*vec2(2.,-2.)/screen.xy+vec2(0.,-.04),0.,1.);
  int ink=green?(scatter.w>.55?6:5):min(4,int(u*2.+scatter.w*1.45+step(.95,u)));
  float opacity=min(1.,age*4.)*(green?.78:.32+.22*scatter.w);
  opacity*=1.-.99*closeup*(1.-smoothstep(-.15,.15,sa));
  tint=vec4(inks[ink]/255.,opacity);
 }`)
 attach(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;
 in vec2 uv;
 in vec4 tint;
 uniform sampler2D letters;
 out vec4 color;
 void main(){
  float coverage=texture(letters,uv).r;
  color=vec4(tint.rgb,tint.a*coverage);
 }`)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,atlas)
 gl.generateMipmap(gl.TEXTURE_2D)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
 if(gl.getError())throw Error('Texture upload failed')
 // One immutable instance record for each phrase. Only the camera changes per frame.
 const data=new Float32Array(particles.length*12)
 particles.forEach((q,i)=>data.set([q.a,q.r,q.y,q.u??0,q.br??0,q.by??0,q.L??-1,q.id,q.x0,q.y0,q.start,q.light],12*i))
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW)
 for(let i=0;i<3;i++){
  gl.enableVertexAttribArray(i)
  gl.vertexAttribPointer(i,4,gl.FLOAT,false,48,16*i)
  gl.vertexAttribDivisor(i,1)
 }
 gl.enable(gl.BLEND)
 gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
 const [cam,screenSize,macro]=['camera','screen','closeup'].map(key=>gl.getUniformLocation(program,key))
 const sky=document.createElement('canvas')
 sky.style.cssText='position:fixed;inset:0;pointer-events:none'
 scene.style.position='relative'
 scene.before(sky)
 let w,h,S
 function resize(){
  const d=Math.min(devicePixelRatio,2)
  w=sky.width=scene.width=Math.round(innerWidth*d)
  h=sky.height=scene.height=Math.round(innerHeight*d)
  for(const canvas of [scene,sky]){canvas.style.width='100vw';canvas.style.height='100vh'}
  gl.viewport(0,0,w,h)
  S=Math.min(w*.44,h*.42)
  const ctx=sky.getContext('2d')
  const bg=ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,Math.max(w,h)*.7)
  bg.addColorStop(0,'#160811');bg.addColorStop(1,'#020104')
  ctx.fillStyle=bg;ctx.fillRect(0,0,w,h)
  for(const [x,y,l] of stars){ctx.fillStyle='rgba(255,215,230,'+(.48*l*l)+')';ctx.fillRect(x*w,y*h,2*l,2*l)}
 }
 resize()
let t=0,last=performance.now(),playing=true,spin=0,zoom=1,tilt=0
function seek(s){t=s;zoom=1;spin=tilt=0;playing=true}

window.onkeydown=e=>{if(e.code==='Space'){e.preventDefault();playing=!playing}if(e.key==='r')seek(0)}
scene.onwheel=e=>zoom=Math.max(.35,Math.min(50,zoom*Math.exp(-e.deltaY*.001)))
scene.onpointermove=e=>{if(e.buttons){spin+=e.movementX*.01;tilt=Math.max(-1,Math.min(1,tilt+e.movementY*.006))}}
scene.ondblclick=()=>seek(0)

function draw(){
 const ramp=(a,b)=>smooth((t-a)/(b-a))
 const close=ramp(9.3,11.4)-ramp(13.5,16.3),open=ramp(5,8.7)
 const top=ramp(16,20)-ramp(22,26),low=ramp(22,26)-ramp(28,32),detail=ramp(28,32)-ramp(34,39)
 const pitch=.09+.45*open-.54*close+.95*top-.79*low+.34*detail+.19*sin(t*1.35)*ramp(36,40)+tilt
 const angle=t*.41+spin,cp=cos(pitch),sp=sin(pitch)
 const scale=S*zoom*(.86+.44*ramp(0,4)-.25*open+24*close+.12*top-.25*low+2.35*detail)
 const center=.46-.3*open-.97*close-.56*low+.17*detail

 gl.clear(gl.COLOR_BUFFER_BIT)
 gl.uniform4f(cam,t,angle%(2*PI),scale,center)
 gl.uniform4f(screenSize,w,h,cp,sp)
 gl.uniform1f(macro,close)
 gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,particles.length)
 }
 window.onresize=()=>{resize();draw()}
 scene.addEventListener('webglcontextrestored',()=>location.reload())
 function tick(now){
  if(playing)t+=Math.min(.1,(now-last)/1000)
  last=now;draw();requestAnimationFrame(tick)
 }
 const test=new URLSearchParams(location.search).get('frame')
 if(test!==null){t=Number(test);draw()}else requestAnimationFrame(tick)
}
start().catch(error=>{
 document.body.dataset.error=error.message;console.warn(error)
 scene.replaceWith(scene.cloneNode())
 const script=document.createElement('script')
 script.src='./fallback.js'
 document.body.append(script)
})


