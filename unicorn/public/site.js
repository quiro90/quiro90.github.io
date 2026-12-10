const petPhrases = {
 es:[
"Vivo para ahorrar tus tokens. Mi creador vive gastándolos. ¡Ayudalo!",
"¡Hermoso día! Qué lindo es recibir ayuda, ¿no? Mi creador piensa lo mismo.",
"Yo te doy un poquito de magia. Dale a mi creador un poquito de esperanza.",
"Yo me alimento de los tokens que te ahorro. Mi creador vive de la esperanza de que alguien le done un dólar.",
"¿Sabías que, para ahorrar los tokens de tu agente, mi creador tuvo que gastar los de otro? Irónico, ¿no?",
"¡Mi creador me hizo con mucho cariño para ayudarte! ¡Una donación también es una forma de devolver ese cariño!",
"No puedo decirte exactamente cuántos tokens te ahorro, pero sé que con pocos dólares podés ayudar mucho a mi creador.",
"¡Mi creador me enseñó a ser eficiente! Ahora estoy intentando enseñarle a él.",
"Mi creador lleva horas enseñándome a ahorrar tokens. Creo que no entiende cómo funciona el ahorro.",
"Mi creador dice que soy un proyecto de código abierto. Creo que su billetera también.",
"Hoy aprendí a ahorrar todavía más tokens. Mi creador tuvo que comprar más tokens. ¡Estoy muy orgulloso de él!",
"Mi creador dice que el tiempo es dinero. Lleva meses trabajando en mí. No entiendo dónde está el dinero.",
"Mi creador dice que la felicidad no se compra con dinero. Creo que está intentando justificar algo."
 ],
 en:[
"I live to save your tokens. My creator lives to spend them. Help him out!",
"Beautiful day! Isn't it nice to get some help? My creator thinks so too.",
"I give you a little magic. Give my creator a little hope.",
"I feed on the tokens I save you. My creator lives on the hope that someone will donate a dollar.",
"Did you know my creator had to spend another agent's tokens to save yours? Ironic, isn't it?",
"My creator made me with lots of love to help you! A donation is a little way to give that love back!",
"I can't tell you exactly how many tokens I save you, but I know a few dollars could really help my creator.",
"My creator taught me how to be efficient! Now I'm trying to teach him.",
"My creator has spent hours teaching me how to save tokens. I don't think he understands how saving works.",
"My creator says I'm an open-source project. I think his wallet is open too.",
"Today I learned how to save even more tokens. My creator had to buy more tokens. I'm so proud of him!",
"My creator says time is money. He's been working on me for months. I don't understand where the money is.",
"My creator says money can't buy happiness. I think he's trying to justify something."
 ]
};
const petAside = document.getElementById('pet-aside');
let phraseIndex = Math.floor(Math.random() * petPhrases.es.length);
function showPetPhrase() {
  petAside.textContent = petPhrases[lang][phraseIndex];
}
setInterval(() => {
  phraseIndex = (phraseIndex + 1) % petPhrases.es.length;
  showPetPhrase();
}, 90_000);

let lang = document.documentElement.lang;
function syncLanguage() {
  lang = document.documentElement.lang;
  showPetPhrase();
}
document.addEventListener('unicorn-language', syncLanguage);
syncLanguage();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));function scroll(){const max=document.documentElement.scrollHeight-innerHeight;document.getElementById('progress').style.width=(max>0?scrollY/max*100:0)+'%';const rainbow=document.querySelector('.rainbow');if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const r=rainbow.getBoundingClientRect();rainbow.style.translate='0 '+Math.max(-35,Math.min(35,(r.top-innerHeight/3)*.06))+'px'}}window.addEventListener('scroll',scroll,{passive:true});scroll();
// Each boundary has its own cloud layers. Position and opacity are pure functions of scroll.
const chapterElements=[...document.querySelectorAll('section')], cloudField=document.getElementById('cloud-field'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
const smooth=n=>{n=clamp(n);return n*n*(3-2*n)};
const bankShape='M-50 125 C-5 80 35 82 64 99 C80 42 155 30 205 78 C240 10 325 13 363 69 C420 24 478 38 505 92 C550 18 646 16 685 70 C725 43 802 26 845 84 C886 18 972 22 1009 77 C1056 24 1136 41 1169 90 C1235 30 1306 30 1342 90 C1380 48 1430 63 1490 104 L1490 173 C1448 195 1382 211 1332 181 C1285 230 1204 228 1156 183 C1111 226 1031 228 982 182 C934 213 872 224 821 183 C775 229 689 231 644 185 C601 223 532 227 480 182 C425 224 350 232 300 184 C254 219 177 221 130 183 C68 218 7 209 -50 177Z';
const puffShape='M23 82 C7 82 1 67 10 55 C15 47 24 44 34 46 C35 26 51 15 67 16 C83 16 97 28 101 43 C116 33 136 39 142 56 C159 53 176 63 176 78 C176 90 166 97 151 97 H30 C18 97 13 90 23 82Z';
function bank(cls,fill){return `<svg class="cloud-bank ${cls}" viewBox="0 0 1440 240" preserveAspectRatio="none"><path fill="${fill}" d="${bankShape}"/></svg>`}
function puff(cls,fill){return `<svg class="cloud-puff ${cls}" viewBox="0 0 184 104"><path fill="${fill}" d="${puffShape}"/></svg>`}
const boundaries=chapterElements.slice(1).map((section,i)=>{const node=document.createElement('div');node.className='cloud-boundary';node.innerHTML=
  bank('back',i%2?'#e9e5fb':'#e1f7f1')+
  bank('front','#ffffff')+
  puff('left','#fff')+puff('right','#fff')+
  puff('left tiny','#e9e1f9')+puff('right tiny','#def6ef')+
  puff('left soft mini','#fff')+puff('right soft mini','#fff')+
  puff('left soft tiny','#f2ecfd')+puff('right soft tiny','#eafbf5');
cloudField.append(node);return {section,node,layers:[...node.children]}});
let framePending=false;
function updateClouds(){framePending=false;const h=window.innerHeight;if(reduced.matches)return;const mobile=innerWidth<=760;const bankH=mobile?Math.min(135,Math.max(75,h*.15)):Math.min(205,Math.max(95,h*.21));
 for(const {section,node,layers} of boundaries){const y=section.getBoundingClientRect().top;const near=y>-bankH*2.3&&y<h+bankH*1.35;node.classList.toggle('is-near',near);if(!near)continue;
 const progress=clamp(1-y/h),middle=Math.sin(Math.PI*progress);const fade=smooth((y+bankH*1.85)/(bankH*1.12))*smooth((h+bankH*1.4-y)/(bankH*1.35));
 const [back,front,...puffs]=layers;
 back.style.transform=`translate3d(${(progress-.5)*1.8}%,${y-bankH*.74+(progress-.5)*bankH*.28}px,0)`;back.style.opacity=String((.58+.18*middle)*fade);
 front.style.transform=`translate3d(${(.5-progress)*1.2}%,${y-bankH*.49-(progress-.5)*bankH*.08}px,0)`;front.style.opacity=String((.87+.09*middle)*fade);
 // The small clouds already sit along the bottom when a chapter is reached.
 // Their opening and fading depend only on scroll position, so scrolling upward gathers them again.
 puffs.forEach((el,i)=>{
   const side=i%2===0?-1:1,pair=Math.floor(i/2);
   const open=smooth(progress/.87),opacity=(1-smooth((progress-.18)/.68))*fade;
   const offsets=[.32,.22,.10,.43],heights=[.51,.82,.66,.92];
   const initial=innerWidth*(.5+side*offsets[pair]);
   const spread=innerWidth*(.17+pair*.035);
   const x=initial+side*spread*open-el.getBoundingClientRect().width/2;
   const dy=-bankH*heights[pair]-bankH*(.12+pair*.055)*open;
   el.style.transform=`translate3d(${x}px,${y+dy}px,0)`;
   el.style.opacity=String(opacity*[.95,.78,.88,.68][pair]);
 });
 }}
function scheduleClouds(){if(!framePending){framePending=true;requestAnimationFrame(updateClouds)}}
window.addEventListener('scroll',scheduleClouds,{passive:true});window.addEventListener('resize',scheduleClouds);reduced.addEventListener('change',scheduleClouds);updateClouds();

const buttons = [...document.querySelectorAll('[data-example]')];
const examples = [...document.querySelectorAll('.example')];
buttons.forEach((button, index) => button.addEventListener('click', () => {
  examples.forEach((example, i) => {
    example.hidden = i !== index;
    buttons[i].setAttribute('aria-pressed', String(i === index));
  });
}));

document.querySelectorAll('[data-dialog]').forEach(trigger => {
  const dialog = document.getElementById(trigger.dataset.dialog);
  const close = dialog.querySelector('[data-close]');
  trigger.addEventListener('click', () => {
    close.setAttribute('aria-label', lang === 'es' ? 'Cerrar' : 'Close');
    dialog.showModal();
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
});
