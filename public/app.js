const $ = selector => document.querySelector(selector)
const scenes = [
 ['Sunset','7260b450','3c723262'],['City','8759724b','fd58f49f'],
 ['Interior','81330522','c66472c6'],['Hall','a91105e3','fffddf18']
]
const jpg = id => 'assets/'+id+'.jpg'
let index = 0
function select(group,i){
 Array.from($(group).children).forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j))
}
function show(i){
 index=(i+scenes.length)%scenes.length
 const [,after,before]=scenes[index]
 $('.after').src=jpg(after)
 $('.before').src=jpg(before)
 select('.scenes',index)
 select('.previews',index)
 $('.previews').style.setProperty('--active',index)
 Array.from($('.photos').children).forEach((img,j)=>img.classList.toggle('active',j===index))
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  $('.split').animate([{opacity:.35,scale:1.012},{opacity:1,scale:1}],{duration:720,easing:'ease-out'})
 }
}
scenes.forEach(([name,id],i)=>{
 const button=document.createElement('button')
 button.textContent=name
 button.onclick=()=>show(i)
 $('.scenes').append(button)
 const image=new Image()
 image.alt=''
 image.fetchPriority=i===0?'high':'low'
 image.src=jpg(id)
 $('.photos').append(image)
 const preview=document.createElement('button')
 preview.onclick=button.onclick
 preview.setAttribute('aria-label',name)
 $('.previews').append(preview)

})
show(0)
for (const group of document.querySelectorAll('.previews,.scenes')) {
 group.addEventListener('keydown', e => {
  if (!['ArrowLeft','ArrowRight'].includes(e.key)) return
  e.preventDefault()
  show(index + (e.key === 'ArrowRight' ? 1 : -1))
  group.children[index].focus({preventScroll:true})
 })
}
let touch
$('#home').addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true})
$('#home').addEventListener('touchend',e=>{
 if(!touch)return
 const end=e.changedTouches[0], dx=end.clientX-touch.clientX
 if(Math.abs(dx)>55 && Math.abs(dx)>2*Math.abs(end.clientY-touch.clientY))show(index-Math.sign(dx))
 touch=null
},{passive:true})
$('input').oninput=e=>$('.split').style.setProperty('--pos',e.target.value+'%')
const files=[
 ['Windows','win','EXE · 12.5 MB',$('.primary').href],
 ['Android','android','APK · ARM64 · ~156 MB','/api/download?platform=android'],
 ['iOS','apple','IPA · 131.5 MB','https://media.githubusercontent.com/media/daniil179828/ipaqwleyshade/main/QwleyShade-2.743.1136-fixed.ipa'],
 ['Other','ext','Archive · External version','https://github.com/daniil179828/external']
]
const icon=id=>'<svg><use href="#'+id+'"/></svg>'
for(const [name,id,size,url] of files){
 const link=document.createElement('a')
 link.href=url
 link.innerHTML=icon(id)+'<span>'+name+'<small>'+size+'</small></span>'+icon('down')
 $('.files').append(link)
}
const otherLink=document.querySelector('.files a:last-child')
fetch('https://api.github.com/repos/daniil179828/external/contents/')
 .then(r=>{if(!r.ok)throw new Error();return r.json()})
 .then(list=>{
  const f=(Array.isArray(list)?list:[]).find(x=>x.type==='file'&&!x.name.startsWith('.'))
  if(f&&f.download_url)otherLink.href=f.download_url
 })
 .catch(()=>{otherLink.href='https://github.com/daniil179828/external'})
const ua=navigator.userAgent
const preferred=/Android/i.test(ua)?1:/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)?2:0
const [platform,symbol,,url]=files[preferred]
$('.primary').href=url
$('.primary').innerHTML=icon(symbol)+'Download for '+platform
const modal=$('dialog')
document.querySelectorAll('.choose').forEach(btn=>btn.onclick=()=>modal.showModal())
$('.close').onclick=()=>modal.close()
modal.onclick=e=>{
 const b=modal.getBoundingClientRect()
 if(e.target===modal && (e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom)) modal.close()
}
document.addEventListener('click',e=>{
 const open=e.target.closest('.menu') && !$('nav').classList.contains('open')
 $('nav').classList.toggle('open',!!open)
 $('.menu').setAttribute('aria-expanded',!!open)
})
document.addEventListener('keydown',e=>{if(e.key==='Escape' && $('nav').classList.contains('open'))$('.menu').click()})

const translations = {
  "Shader previews": "Примеры шейдеров",
  "Overview": "Обзор",
  "Compare": "Сравнение",
  "Launcher": "Лаунчер",
  "Download ": "Скачать ",
  "Compatibility": "Совместимость",
  "Qwley Shade works with every version of Roblox on AMD and NVIDIA graphics cards.": "Qwley Shade работает со всеми версиями Roblox на видеокартах AMD и NVIDIA.",
  "Capture in-game screenshots with NVIDIA Ansel on supported NVIDIA graphics cards.": "На совместимых видеокартах NVIDIA можно делать снимки игры с помощью NVIDIA Ansel.",
  "Open source": "Открытый код",
  "View on GitHub ↗": "Смотреть на GitHub ↗",
  "Other platforms": "Другие платформы",
  "Before and after": "С шейдерами и без",
  "Drag the slider to see how the light and shadows change in the same scene.": "Двигайте ползунок, чтобы сравнить освещение и детали в одной сцене.",
  "Original": "Без шейдеров",
  "Windows launcher": "Лаунчер для Windows",
  "Launch Roblox and check for Qwley Shade updates in one place.": "Запускайте Roblox и следите за обновлениями Qwley Shade в одном окне.",
  "Frequently asked questions": "Частые вопросы",
  "Which download should I choose?": "Как выбрать версию Qwley Shade?",
  "Choose the EXE launcher for Windows 10 or 11, the APK for ARM64 Android devices, or the IPA for iOS. See all versions in the ": "Для Windows 10 и 11 скачайте лаунчер EXE, для Android с процессором ARM64 — APK, для iOS — IPA. Все варианты доступны в ",
  "download menu": "меню загрузки",
  "How do I install the IPA on my iPhone?": "Как установить IPA на iPhone?",
  "You’ll need to sign the IPA using an app signing tool or service before you can install it on your iPhone.": "Для установки IPA понадобится подписать приложение с помощью сервиса или программы для подписи. Скачанный файл не устанавливается автоматически.",
  "Will shaders affect my FPS?": "Как шейдеры влияют на FPS?",
  "Visual effects put extra load on your GPU. Frame rate depends on your device, graphics settings and the scene you’re playing.": "Дополнительные эффекты увеличивают нагрузку на графический процессор. Частота кадров зависит от устройства, настроек графики и самой сцены.",
  "Where can I find updates?": "Где следить за обновлениями?",
  "Follow the ": "Новости проекта выходят в ",
  "Qwley Shade Telegram channel": "Telegram-канале Qwley Shade",
  " for news. The Windows launcher also includes a changelog.": ". В лаунчере для Windows также есть история изменений.",
  "Download Qwley Shade": "Скачать Qwley Shade",
  "Choose your platform to download from GitHub.": "Выберите платформу для загрузки с GitHub.",
  "The iOS app requires IPA signing before installation.": "Для установки IPA потребуется подпись приложения.",
  "Menu": "Меню",
  "Previous scene": "Предыдущая сцена",
  "Next scene": "Следующая сцена",
  "Go to comparison": "Перейти к сравнению",
  "With shaders": "С шейдерами",
  "Without shaders": "Без шейдеров",
  "Percentage shown without shaders": "Доля кадра без шейдеров",
  "Qwley Shade launcher": "Окно лаунчера Qwley Shade",
  "Close": "Закрыть",
  "Sunset": "Закат",
  "City": "Город",
  "Interior": "Интерьер",
  "Hall": "Зал",
  "Other": "Другое",
  "Archive · External version": "Архив · Внешняя версия"
}
translations['Download for '+platform]='Скачать для '+platform
for(const [,,size] of files) if(!Object.hasOwn(translations,size)) translations[size]=size.replace('.',',').replace(' MB',' МБ')
const localized = []
const walker=document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
while(walker.nextNode()){
 const node=walker.currentNode
 const original=node.data
 if(Object.hasOwn(translations,original)) localized.push(ru=>node.data=ru?translations[original]:original)
}
for(const el of document.querySelectorAll('[alt],[aria-label]')){
 const attr=el.hasAttribute('alt')?'alt':'aria-label'
 const original=el.getAttribute(attr)
 if(Object.hasOwn(translations,original)) localized.push(ru=>el.setAttribute(attr,ru?translations[original]:original))
}
function setLanguage(lang){
 const ru=lang==='ru'
 document.documentElement.lang=lang
 document.title='QWLEY SHADE — '+(ru?'Шейдеры для Roblox':'Roblox Shaders')
 $('.language span').textContent=ru?'EN':'RU'
 $('.language').setAttribute('aria-label',ru?'Switch to English':'Переключить на русский')
 $('.language').lang=ru?'en':'ru'
 localized.forEach(update=>update(ru))
}
let initial='en'
try{if(localStorage.getItem('qwley-lang')==='ru') initial='ru'}catch{}
setLanguage(initial)
$('.language').onclick=()=>{
 const lang=document.documentElement.lang==='en'?'ru':'en'
 setLanguage(lang)
 try{localStorage.setItem('qwley-lang',lang)}catch{}
}

const bar=$('header')
function updateBar(){bar.classList.toggle('compact',scrollY>56)}
updateBar()
window.addEventListener('scroll',updateBar,{passive:true})
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
if(!reduced.matches){
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries) if(entry.isIntersecting){
   entry.target.classList.add('visible')
   observer.unobserve(entry.target)
  }
 },{threshold:0.04})
 document.querySelectorAll('#compare h2,.split,#features>div,#launcher>div,#launcher img,#faq h2,details,.closing').forEach(el=>{
  el.classList.add('reveal')
  observer.observe(el)
 })
}

const sky=$('#sky'),ctx=sky.getContext('2d')
function paint(t){
 const w=sky.clientWidth,h=sky.clientHeight,d=Math.min(2,devicePixelRatio)
 if(sky.width!==Math.round(w*d)||sky.height!==Math.round(h*d)){
  sky.width=w*d; sky.height=h*d
 }
 ctx.setTransform(d,0,0,d,0,0)
 ctx.clearRect(0,0,w,h)
 ctx.font='11px monospace'
 const chars=' .:~+x=*#%'
 for(let x=0;x<w;x+=8){
  const u=x/w,edge=Math.abs(2*u-1)
  const y0=.8-.17*edge**2+.09*Math.sin(12*u+t)+.045*Math.cos(24*u-t)
  for(let y=0;y<h;y+=12){
   const v=y/h
   const wave=Math.sin(19*u+8*v+t)+.56*Math.sin(34*v-29*u+t)+.34*Math.sin(71*u+51*v-t)
   const density=1-Math.abs(v-y0+.078*wave)*4.4+.11*Math.sin(x*12+y*23)
   if(density<.12)continue
   ctx.globalAlpha=Math.min(.74,density*.73)*Math.min(1,edge*1.6)*Math.min(1,(1-v)*7)
   ctx.fillStyle=u<.5?'#357ce5':'#8263dc'
   ctx.fillText(chars[Math.min(9,Math.floor(density*9))],x,y)
  }
 }
}
let timer
function animateSky(){
 clearInterval(timer)
 paint(0)
 if(!reduced.matches && !document.hidden)timer=setInterval(()=>{
  if(sky.getBoundingClientRect().bottom>0)paint(performance.now()/3800)
 },85)
}
new ResizeObserver(animateSky).observe(sky)
reduced.addEventListener('change',animateSky)
document.addEventListener('visibilitychange',animateSky)

if (!reduced.matches && matchMedia('(hover:hover)').matches) {
 for (const panel of document.querySelectorAll('header,.glass,.previews,dialog')) {
  panel.addEventListener('pointermove', event => {
   const rect=panel.getBoundingClientRect()
   panel.style.setProperty('--shine',100*(event.clientX-rect.left)/rect.width+'%')
  })
 }
}
