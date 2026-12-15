const phrases=`Frisian|Ik hâld fan dy
Corsican|Ti tengu caru
English|I love you
Persian|دوستت دارم
Arabic|أحبك
French|Je t’aime
Spanish|Te amo
Italian|Ti amo
German|Ich liebe dich
Dutch|Ik hou van je
Portuguese|Eu te amo
Russian|Я тебя люблю
Ukrainian|Я тебе кохаю
Polish|Kocham cię
Czech|Miluji tě
Slovak|Ľúbim ťa
Slovene|Ljubim te
Croatian|Volim te
Serbian|Волим те
Bosnian|Volim te
Bulgarian|Обичам те
Macedonian|Те сакам
Belarusian|Я цябе кахаю
Greek|Σ’ αγαπώ
Albanian|Të dua
Romanian|Te iubesc
Hungarian|Szeretlek
Finnish|Rakastan sinua
Estonian|Ma armastan sind
Latvian|Es tevi mīlu
Lithuanian|Aš tave myliu
Swedish|Jag älskar dig
Danish|Jeg elsker dig
Norwegian|Jeg elsker deg
Icelandic|Ég elska þig
Faroese|Eg elski teg
Irish|Tá grá agam duit
Welsh|Rwy’n dy garu di
Scottish Gaelic|Tha gaol agam ort
Breton|Me az kar
Basque|Maite zaitut
Catalan|T’estimo
Galician|Quérote
Maltese|Inħobbok
Luxembourgish|Ech hunn dech gär
Latin|Te amo
Esperanto|Mi amas vin
Turkish|Seni seviyorum
Azerbaijani|Səni sevirəm
Armenian|Ես քեզ սիրում եմ
Georgian|მიყვარხარ
Kurdish|Ez ji te hez dikim
Hebrew|אני אוהב אותך
Yiddish|איך האָב דיך ליב
Pashto|زه درسره مینه لرم
Urdu|میں تم سے محبت کرتا ہوں
Hindi|मैं तुमसे प्यार करता हूँ
Bengali|আমি তোমাকে ভালোবাসি
Punjabi|ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ
Gujarati|હું તને પ્રેમ કરું છું
Marathi|मी तुझ्यावर प्रेम करतो
Nepali|म तिमीलाई माया गर्छु
Tamil|நான் உன்னை காதலிக்கிறேன்
Telugu|నేను నిన్ను ప్రేమిస్తున్నాను
Malayalam|ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു
Kannada|ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ
Sinhala|මම ඔයාට ආදරෙයි
Assamese|মই তোমাক ভাল পাওঁ
Odia|ମୁଁ ତୁମକୁ ଭଲ ପାଏ
Sindhi|مان توسان پيار ڪريان ٿو
Tajik|Ман туро дӯст медорам
Kazakh|Мен сені сүйемін
Kyrgyz|Мен сени сүйөм
Uzbek|Men seni sevaman
Turkmen|Men seni söýýärin
Mongolian|Би чамд хайртай
Mandarin|我爱你
Cantonese|我愛你
Japanese|愛してる
Korean|사랑해
Vietnamese|Anh yêu em
Thai|ฉันรักคุณ
Lao|ຂ້ອຍຮັກເຈົ້າ
Khmer|ខ្ញុំស្រឡាញ់អ្នក
Burmese|မင်းကိုချစ်တယ်
Indonesian|Aku cinta kamu
Malay|Saya cinta padamu
Javanese|Aku tresna karo kowe
Sundanese|Abdi bogoh ka anjeun
Tagalog|Mahal kita
Cebuano|Gihigugma tika
Ilocano|Ay-ayaten ka
Swahili|Nakupenda
Afrikaans|Ek is lief vir jou
Zulu|Ngiyakuthanda
Xhosa|Ndiyakuthanda
Shona|Ndinokuda
Sesotho|Kea u rata
Setswana|Ke a go rata
Kinyarwanda|Ndagukunda
Somali|Waan ku jeclahay
Amharic|እወድሃለሁ
Hausa|Ina son ki
Yoruba|Mo nífẹ̀ẹ́ rẹ
Igbo|A hụrụ m gị n’anya
Malagasy|Tiako ianao
Chichewa|Ndimakukonda
Wolof|Dama la bëgg
Luganda|Nkwagala
Oromo|Sin jaalladha
Hawaiian|Aloha au iā ʻoe
Māori|Kei te aroha au ki a koe
Samoan|Ou te alofa ia te oe
Tongan|ʻOku ou ʻofa atu
Fijian|Au domoni iko
Haitian Creole|Mwen renmen ou
Quechua|Munakuyki
Guarani|Rohayhu
`.trim().split('\n').map(s=>s.split('|'))

const ctx=scene.getContext('2d',{alpha:false}),N=22186
const {sin,cos,PI}=Math, tau=2*PI
let seed=118
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function smooth(x){x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
// Cache shaped Unicode strings so cursive scripts stay joined.
const inks=['#c03564','#ed527d','#ff82a0','#ffb6bf','#ffe0d9','#3aa57c','#87efb4']
const words=inks.map(color=>phrases.map(([lang,str])=>{
 const c=document.createElement('canvas'),g=c.getContext('2d')
 c.width=420;c.height=76;g.font='44px Georgia, serif';g.textAlign='center'
 g.fillStyle=color;g.fillText(str,210,52,408)
 return [c,Math.min(408,g.measureText(str).width)+10]
}))
const stars=Array.from({length:360},()=>[rand(),rand(),rand()])
const tiny=document.createElement("canvas")
tiny.width=672;tiny.height=7*15*16
const brush=tiny.getContext("2d")
brush.imageSmoothingQuality="high"
words.forEach((list,k)=>list.forEach(([img],i)=>brush.drawImage(img,i%8*84,(k*15+Math.floor(i/8))*16,84,15)))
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
let w,h,S,bg
function resize(){
 let d=Math.min(devicePixelRatio,1.6)
 scene.width=w=Math.round(innerWidth*d);scene.height=h=Math.round(innerHeight*d)
 scene.style.width=innerWidth+'px';scene.style.height=innerHeight+'px'
 S=Math.min(w*.44,h*.42)
 bg=ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,Math.max(w,h)*.7)
 bg.addColorStop(0,'#160811');bg.addColorStop(1,'#020104')
}
onresize=()=>{resize();draw()};resize()
let t=0,last=performance.now(),playing=true,spin=0,zoom=1,tilt=0
function seek(s){t=s;zoom=1;spin=tilt=0;playing=true}

onkeydown=e=>{if(e.code==='Space'){e.preventDefault();playing=!playing}if(e.key==='r')seek(0)}
scene.onwheel=e=>zoom=Math.max(.35,Math.min(50,zoom*Math.exp(-e.deltaY*.001)))
scene.onpointermove=e=>{if(e.buttons){spin+=e.movementX*.01;tilt=Math.max(-1,Math.min(1,tilt+e.movementY*.006))}}
scene.ondblclick=()=>seek(0)
const buckets=Array.from({length:100},()=>[])
function draw(){
 const ramp=(a,b)=>smooth((t-a)/(b-a))
 const close=ramp(9.3,11.4)-ramp(13.5,16.3),open=ramp(5,8.7)
 const top=ramp(16,20)-ramp(22,26),low=ramp(22,26)-ramp(28,32),detail=ramp(28,32)-ramp(34,39)
 const pitch=.09+.45*open-.54*close+.95*top-.79*low+.34*detail+.19*sin(t*1.35)*ramp(36,40)+tilt
 const angle=t*.41+spin,cp=cos(pitch),sp=sin(pitch)
 const scale=S*zoom*(.86+.44*ramp(0,4)-.25*open+24*close+.12*top-.25*low+2.35*detail)
 const center=.46-.3*open-.97*close-.56*low+.17*detail
 ctx.resetTransform();ctx.globalAlpha=1;ctx.fillStyle=bg;ctx.fillRect(0,0,w,h)
 for(const [x,y,l] of stars){ctx.fillStyle='rgba(255,215,230,'+(.48*l*l)+')';ctx.fillRect(x*w,y*h,2*l,2*l)}
 for(const b of buckets)b.length=0
 let total=0
 for(const q of particles){
 const age=t-q.start
 if(age<0)continue
 total++
 const f=smooth(age/1.35),g=q.green
 const k=g?1:ramp(4.85+q.L*2,7.25+q.L*2)
 const r=g?q.r:q.br+(q.r-q.br)*k
 const y=(g?q.y:q.by+(q.y-q.by)*k)-center
 const a=q.a+angle+(1-f)*2,sa=sin(a),ca=cos(a)
 const z=r*sa*cp+y*sp, perspective=3.6/(3.6-z)
 q.x=w/2+scale*((1-f)*q.x0+f*r*ca*perspective)
 q.py=h*.52+scale*((1-f)*q.y0+f*(r*sa*sp-y*cp)*perspective)
 q.width=scale*(g?.033:.097)*perspective*(2.3-1.3*f)
 if(q.x< -q.width||q.x>w+q.width||q.py< -q.width||q.py>h+q.width)continue
 q.rot=f*(g?.12*ca:Math.atan2(sa*sp-(1-k)*1.6+k*(q.u-.53)*1.85,ca))
 q.opacity=Math.min(1,age*4)*(g?.78:.32+.22*q.light)*(1-.99*close*(sa<0))
 q.ink=g?5+(q.light>.55):Math.min(4,Math.floor(q.u*2+q.light*1.45+(q.u>.95?1:0)))
 buckets[Math.max(0,Math.min(99,Math.floor(50+z*38)))].push(q)
 }
 for(const b of buckets)for(const q of b){
 const [img,len]=words[q.ink][q.id],d=q.width/320,c=d*cos(q.rot),s=d*sin(q.rot)
 const fit=q.green?Math.min(1,245/len)*Math.min(1,1.1*Math.abs(sin(q.a+angle))+.08):1
 ctx.setTransform(c*fit,s*fit,-s,c,q.x,q.py);ctx.globalAlpha=q.opacity
 if(q.width<65)ctx.drawImage(tiny,q.id%8*84,(q.ink*15+Math.floor(q.id/8))*16,84,15,-210,-38,420,76)
 else ctx.drawImage(img,210-len/2,0,len,76,-len/2,-38,len,76)
 }


}
function tick(now){
 if(playing)t+=(now-last)/1000
 last=now;draw();requestAnimationFrame(tick)
}
if(phrases.length!==118||particles.length!==N)throw Error("Count mismatch")
const test=new URLSearchParams(location.search).get('frame')
if(test!==null){t=Number(test);draw()}else requestAnimationFrame(tick)

