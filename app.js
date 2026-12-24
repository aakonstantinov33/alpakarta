'use strict'
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), body=document.body, html=document.documentElement
const shapes={
 map:'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2ZM9 3v15m6-12v15',
 heart:'M20.5 5.7C18.6 3.5 15 3.2 12 6.4 9 3.2 5.4 3.5 3.5 5.7c-2.5 2.8-1.6 6.3.8 8.7l7.7 7 7.7-7c2.4-2.4 3.3-5.9.8-8.7Z',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9.1 9a3 3 0 1 1 4.7 2.4C12.5 12.2 12 12.6 12 14m0 3h.01',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',x:'M6 6l12 12M6 18 18 6',
 sliders:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
 pin:'M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 bars:'M5 20v-5m7 5V9m7 11V4',sort:'M7 20V4m-4 4 4-4 4 4m6-4v16m-4-4 4 4 4-4',
 down:'m6 9 6 6 6-6',up:'m6 15 6-6 6 6',back:'M20 12H4m7-7-7 7 7 7',expand:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',
 plus:'M4 12h16M12 4v16',minus:'M4 12h16',locate:'M3 10.5 21 3l-7.5 18-2.3-8.2Z',layers:'m2 8 10-5 10 5-10 5Zm0 4 10 5 10-5m-20 4 10 5 10-5',
 check:'m4 12 5 5L20 6',link:'M14 4h6v6m0-6L10 14m0-9H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5',
 tel:'M4 3h4l2 5-2.5 2.7a15 15 0 0 0 5.8 5.8L16 14l5 2v4c0 1-1 1.5-2 1.4C10 20 4 14 2.6 5 2.5 4 3 3 4 3Z',
 mail:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2Zm-1 2 9 7 9-7',
 copy:'M8 16H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v3M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20m-10 10c-6-5-6-15 0-20 6 5 6 15 0 20Z',
 park:'M12 2 6 10h3l-5 7h7v4h2v-4h7l-5-7h3L12 2Z',
 zoo:'M5.2 10.3a1.6 2.1-20 1 1-3 .9 1.6 2.1-20 1 1 3-.9Zm5-4A1.7 2.4-10 1 1 7 7a1.7 2.4-10 1 1 3.2-.7Zm4.1 0a1.7 2.4 10 1 0 3.2.7 1.7 2.4 10 1 0-3.2-.7Zm4.7 4a1.6 2.1 20 1 0 3 .9 1.6 2.1 20 1 0-3-.9Zm-6.9.8c-2.4 0-7.3 5.5-6.3 8s4.2.5 6.3.5 5.3 2 6.3-.5-3.9-8-6.3-8Z',
 pet:'M7.5 11C3 1 8 0 10 5l1 5h2l1-5c2-5 7-4 2.5 6 6 4 3.5 11-4.5 11S1.5 15 7.5 11ZM9 15h.1m5.9 0h.1m-4.1 3h2',
 farm:'M3 20v-9l2-5 7-3 7 3 2 5v9ZM8 20v-8h8v8m-8-8 8 8m-8 0 8-8m-5-4h2',
 hotel:'M5 21V4h14v17M3 21h18m-11 0v-5h4v5M9 8h1m4 0h1m-6 4h1m4 0h1',
 tour:'M3 20 10 6l7 14Zm10-9 3-6 6 15h-5m-7-6v6M7 12l3 2 3-2',
 base:'M3 11 12 3l9 8m-16-1v11h14V10m-9 11v-7h4v7m2-14V4h2v5',
 glamp:'m3 20 9-15 9 15Zm7-18 4 7m0-7-4 7m-2 11 4-7 4 7',
 rest:'M3 20V6m18 14v-7q0-3-3-3h-5v7M3 17h18M10 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z'}
function ico(k){return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(k==='bars'?3:1.9)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+shapes[k]+'"/></svg>'}
$$('[data-icon]').forEach(i=>i.innerHTML=ico(i.dataset.icon))
const cats={park:['Парк','Парки','#9b6325'],zoo:['Зоопарк','Зоопарки','#e57935'],pet:['Контактный зоопарк','Контактные зоопарки','#d94e87'],farm:['Ферма','Фермы и ранчо','#119871'],glamp:['Глэмпинг','Глэмпинги','#8953cf'],base:['База отдыха','Базы отдыха','#3285db'],tour:['Турбаза','Турбазы и кемпинги','#079aa9'],hotel:['Загородный отель','Загородные отели','#5962d6'],rest:['Дом отдыха','Дома отдыха и пансионаты','#d55843']}
const popularityLabels=['Все объекты','Низкая','Средняя','Высокая','Все парки','Нет данных']
const levels=['Любой интерес','Слабый','Умеренный','Сильный']
const reasons=['','В описании упоминаются альпаки. Стоит уточнить, содержит ли их сама организация и планирует ли она пополнять стадо.','В материалах есть упоминание фермы, конюшни, мини-зоопарка или кормления животных. Уточните, принадлежит ли площадка самой организации.','Формат фермы или контактного зоопарка подходит для знакомства гостей с альпаками. Условия содержания пока неизвестны.','У зоопарка есть опыт работы с животными. Планы по расширению коллекции неизвестны.','Есть признаки семейного отдыха или конных прогулок. Наличие места и персонала для альпак нужно уточнить.','На территории предусмотрен загородный отдых. Подходящий участок и опыт ухода за животными пока не подтверждены.','У площадки узкая специализация. Данных о подходящей программе для альпак мало.','В доступном описании не найдено программ с сельскохозяйственными животными или других явных признаков спроса.','Данных об этом месте мало. В карточке на карте не нашлось признаков спроса. Сначала уточните, работает ли объект.']
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/гл[еэа]мпинг(?:ами|ах|ов|ам|ом|и|а|у|е)?|glampings?/g,'глэмпинг').replace(/[^a-zа-яіїєў0-9]+/gi,' ').trim()
const fmt=n=>n.toLocaleString('ru-RU'),mobileLayout=matchMedia('(max-width: 600px), (max-width: 800px) and (orientation: portrait)'),mobile=()=>mobileLayout.matches
const saved=(k,d)=>{try{return JSON.parse(localStorage.getItem('ak-'+k))??d}catch{return d}}
const store=(k,v)=>{try{localStorage.setItem('ak-'+k,JSON.stringify(v))}catch{notice('Сохранение на устройстве недоступно')}}
const fav=new Set(saved('fav',[]).map(id=>id==='park-ot-e442f7a771a742d380cdcabd1d3b7fb5'?'park-ot-ff66e76d9b934e17bb753ead61859197':id)),byId=new Map(),regions={}
let places=window.PREVIEW_PLACES||[],extra=[],allPlaces=places
let belarus=[],byRegions=new Set(),sortedRegions=[]
let catalogReady=false
const catalogControls=['region','category','legend','interest','popularity','overview','favorites','help','sitesOnly'].map(id=>document.getElementById(id))
const status=$('#catalogStatus'),retry=$('#retryCatalog')
const favoritesButton=$('#sendFavorites')
const botChat='https://t.me/AlpaMap_app'
const publicMap='https://aakonstantinov33.github.io/alpakarta/'
let sendingFavorites=false,draftParts=[]
function indexPlaces(){
 allPlaces=places.concat(extra)
 byId.clear()
 for(const r of Object.keys(regions))delete regions[r]
 for(const x of allPlaces){
  byId.set(x.id,x)
  if(!x.off)regions[x.r]=(regions[x.r]||0)+1
 }
 belarus=places.filter(x=>x.cc==='BY')
 byRegions=new Set(belarus.map(x=>x.r))
 sortedRegions=Object.keys(regions).sort((a,b)=>a.localeCompare(b,'ru'))
}
function matchesRegion(x){
 if(region==='country-by')return x.cc==='BY'
 if(region==='other-regions')return x.cc!=='BY'
 return !region||x.r===region
}
function regionLabel(){
 if(region==='country-by')return 'Беларусь'
 if(region==='other-regions')return 'Другие регионы'
 if(!region)return 'Все регионы'
 return mobile()?region.replace(' область',' обл.'):region
}
function searchKey(x){
 return x.key??=norm([x.n,x.r,x.a,x.cc==='BY'?'Беларусь Белоруссия Belarus':null,x.aliases,x.reg,cats[x.k][0],cats[x.k][1],x.r==='Московская область'?'Подмосковье':x.r==='Санкт-Петербург'?'спб питер':''].filter(Boolean).join(' '))
}
indexPlaces()
const map=makeMap(),markers=L.layerGroup().addTo(map),dialog=$('#modal'),detail=$('#details'),query=$('#query'),list=$('#list')
let sitesOnly=false,tg,focusId=null,region='',kind=[],level=0,popularity=0,requirements=[],onlyFav=false,sort=0,subset=places,shown=[],timer,cursor=0,highlight=null
let expand=false,searchTimer,attendanceMode='all'
function shortLabels(){
 const shortQuery=query.clientWidth<(html.classList.contains('big')?290:235)
 query.placeholder=shortQuery?'Место или регион':'Название, город или регион'
 const compactFilters=$('#filters').clientWidth<(html.classList.contains('big')?400:350)
 const t=$('#interest span')
 t.textContent=level?levels[level]:'Альпаки'
 $('#popularity span').textContent=popularity
  ? (compactFilters&&popularity===4?'Парки':popularityLabels[popularity])
  : (compactFilters?'Парки':'Популярность')
 $('#legend span').textContent=mobile()&&window.innerWidth<370?'Цвета':'Обозначения'
 $('#interest').setAttribute('aria-label','Интерес к покупке альпак')
}
function notice(t){
 clearTimeout(timer)
 const target=dialog.open?$('#dialogNotice'):$('#toast')
 const other=dialog.open?$('#toast'):$('#dialogNotice')
 other.hidden=true
 target.textContent=t;target.hidden=false
 timer=setTimeout(()=>target.hidden=true,3200)
}
function haptic(){if(tg?.isVersionAtLeast('6.1'))tg.HapticFeedback?.selectionChanged()}
function backState(){if(tg?.isVersionAtLeast('6.1'))tg.BackButton[dialog.open||focusId||expand||onlyFav||query.value||region||level||popularity||kind.length||requirements.length||!sitesOnly?'show':'hide']()}
function goBack(){if(dialog.open)dialog.close();else if(focusId)closeCard();else if(expand)expandList(false);else reset()}
window.initTelegram=()=>{
 const app=window.Telegram?.WebApp;if(!app||tg||app.platform==='unknown')return
 tg=app;tg.ready();tg.expand()
 if(tg.isVersionAtLeast('6.1'))tg.BackButton.onClick(goBack)
 if(tg.isVersionAtLeast('7.7'))tg.disableVerticalSwipes()
 function theme(){html.classList.toggle('dark',tg.colorScheme==='dark')}
 theme();tg.onEvent('themeChanged',theme);tg.onEvent('viewportChanged',()=>map.invalidateSize());backState();syncFavoriteSend()
}
function styleCat(k){return '--c:'+cats[k][2]}
function category(x){return '<span class="cat"><i class="dot" style="'+styleCat(x.k)+'"></i>'+cats[x.k][0]+(x.off?' · По адресу':'')+'</span>'}
function rating(u,long=false){return '<span class="rating u'+u+'"><span class="signal" aria-hidden="true"><i></i><i></i><i></i></span>'+levels[u]+' интерес'+(long?' к альпакам':'')+'</span>'}
function heart(x){let on=fav.has(x.id);return '<button class="heart '+(on?'on':'')+'" data-fav="'+x.id+'" aria-pressed="'+on+'" aria-label="'+(on?'Убрать из избранного':'В избранное')+' — '+esc(x.n)+'">'+ico('heart')+'</button>'}
function photo(x){return '<span class="photo" style="'+styleCat(x.k)+'">'+ico(x.k)+(x.i?'<img loading="lazy" fetchpriority="low" decoding="async" alt="" data-img="'+x.id+'" src="'+esc(x.i[0])+'">':'')+'</span>'}
function failImage(img){const p=byId.get(img.dataset.img);if(p?.i?.[1]&&!img.dataset.retry){img.dataset.retry='1';img.src=p.i[1]}else img.remove()}
document.addEventListener('error',e=>{if(e.target.dataset?.img)failImage(e.target)},true)
document.addEventListener('load',e=>{if(e.target.dataset?.img&&(e.target.naturalWidth<72||e.target.naturalHeight<52))failImage(e.target)},true)
function changeFav(id){
 if(fav.has(id))fav.delete(id);else fav.add(id)
 store('fav',[...fav]);haptic();syncNav()
 let restoreFavoriteFocus=false
 $$('[data-fav="'+id+'"]').forEach(button=>{
  const active=button===document.activeElement
  const parent=button.parentElement
  button.outerHTML=heart(byId.get(id))
  if(active){
   restoreFavoriteFocus=true
   parent.querySelector('[data-fav="'+id+'"]').focus({preventScroll:true})
  }
 })
 if(onlyFav){
  if(!fav.has(id)&&focusId===id)closeCard()
  filter()
  if(restoreFavoriteFocus&&!fav.has(id)){
   const fallback=mobile()&&expand?listToggle:$('#favorites')
   fallback.focus({preventScroll:true})
  }
 }
 notice(fav.has(id)?'Добавлено в избранное':'Удалено из избранного')
}
function syncNav(){
 $('#favCount').hidden=!fav.size;$('#favCount').textContent=fav.size;$('#favorites').classList.toggle('selected',onlyFav);$('#home').classList.toggle('selected',!onlyFav)
 $('#favorites').setAttribute('aria-label',onlyFav?'Вернуться на карту':'Избранное, '+fav.size)
 $('#favorites').setAttribute('aria-pressed',String(onlyFav))
 syncFavoriteSend()
}
function canSendFavorites(){return Boolean(tg?.initData&&favoritesButton.dataset.endpoint)}
function syncFavoriteSend(){
 favoritesButton.hidden=!onlyFav||!catalogReady||!fav.size
 favoritesButton.disabled=sendingFavorites
 favoritesButton.textContent=sendingFavorites?'Отправляем…':canSendFavorites()?'Отправить избранное в чат':'Открыть черновик в Telegram'
}
function openFavoriteDraft(text){
 const url=botChat+'?text='+encodeURIComponent(text)
 if(tg?.openTelegramLink)tg.openTelegramLink(url)
 else window.open(url,'_blank','noopener,noreferrer')
}
function sendFavoriteDraft(heading,lines){
 draftParts=[heading]
 for(const line of lines){
  const index=draftParts.length-1
  const next=draftParts[index]+'\n\n'+line
  if(encodeURIComponent(next).length<=1800)draftParts[index]=next
  else draftParts.push(heading+'\n\n'+line)
 }
 if(draftParts.length===1){openFavoriteDraft(draftParts[0]);return}
 openDialog('Избранное в Telegram','<p>Список разбит на части. После открытия каждой части нажмите «Отправить» в чате с ботом.</p>'+
  draftParts.map((_,index)=>option('Открыть часть '+(index+1)+' из '+draftParts.length,'favorite-draft',index)).join(''))
}
favoritesButton.onclick=async()=>{
 if(sendingFavorites)return
 const rows=[...fav].map(id=>byId.get(id)).filter(Boolean)
 if(!rows.length){notice('В избранном пока нет доступных объектов');return}
 const heading='Избранное в АльпаКарте'
 const lines=rows.map((place,index)=>{
  const name=[...place.n.replace(/\s+/g,' ').trim()].slice(0,180).join('')
  return (index+1)+'. '+name+' · '+place.r+'\n'+publicMap+'?place='+encodeURIComponent(place.id)
 })
 if(!canSendFavorites()){sendFavoriteDraft(heading,lines);return}
 sendingFavorites=true;syncFavoriteSend()
 try{
  const endpoint=new URL(favoritesButton.dataset.endpoint)
  if(endpoint.protocol!=='https:')throw Error('Invalid favorites endpoint')
  const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({initData:tg.initData,text:[heading,...lines].join('\n\n')}),
   signal:globalThis.AbortSignal?.timeout?.(15000)})
  const result=await response.json()
  if(response.ok&&result.ok){notice('Избранное отправлено в чат с ботом');return}
  if(result.error==='chat_unavailable'){
   openDialog('Чат с ботом','<p>Откройте чат и нажмите «Старт». Затем вернитесь к избранному и повторите отправку.</p>',
    '<button class="primary" data-open-bot>Открыть чат</button>')
   return
  }
  if(result.error==='session_expired'){notice('Откройте карту заново из чата с ботом');return}
  notice('Избранное не отправилось. Попробуйте ещё раз.')
 }catch{
  notice('Не удалось подтвердить отправку. Проверьте чат с ботом.')
 }finally{
  sendingFavorites=false;syncFavoriteSend()
 }
}
function addressText(x){
 const parts=(x.a||'').split(/[·,;]/).map(part=>part.trim().toLowerCase())
 const scope=[x.cc==='BY'?'Беларусь':'',x.r].filter(part=>part&&!parts.includes(part.toLowerCase()))
 return [...scope,x.a].filter(Boolean).join(', ')
}
function addressLine(x){
 const text=esc(addressText(x))
 if(!x.a)return '<span class="address">'+text+'</span>'
 return '<button type="button" class="address address-copy" data-copy-address="'+x.id+'" title="Скопировать адрес" aria-label="Скопировать адрес. '+text+'"><span>'+text+'</span>'+ico('copy')+'</button>'
}
function copyWithSelection(text){
 const field=document.createElement('textarea'),active=document.activeElement
 field.value=text
 field.readOnly=true
 field.style.cssText='position:fixed;inset:0 auto auto 0;width:1px;height:1px;opacity:0'
 const container=dialog.open?dialog:body
 container.append(field)
 try{
  field.focus({preventScroll:true})
  field.select()
  return document.execCommand('copy')
 }catch{
  return false
 }finally{
  field.remove()
  active?.focus({preventScroll:true})
 }
}
async function copyText(text,label,confirmation){
 if(!text)return
 try{
  if(!navigator.clipboard)throw Error('Clipboard unavailable')
  await navigator.clipboard.writeText(text)
 }catch{
  if(!copyWithSelection(text)){
   openDialog(label,'<p>Выделенный текст можно скопировать через меню устройства.</p><div class="search"><input id="manualCopy" aria-label="'+esc(label)+'" readonly value="'+esc(text)+'"></div>')
   const field=$('#manualCopy')
   field.focus()
   field.select()
   return
  }
 }
 notice(confirmation)
}
function card(x){
 const region=x.a?'':addressLine(x)
 return '<article class="card"><button class="open" data-open="'+x.id+'">'+photo(x)+'<span class="copy">'+category(x)+'<strong>'+esc(x.n)+'</strong>'+region+rating(x.u)+'</span></button>'+heart(x)+(x.a?addressLine(x):'')+'</article>'
}
function nextPage(){
 const part=shown.slice(cursor,cursor+24);cursor+=part.length
 list.insertAdjacentHTML('beforeend',part.map(card).join(''))
}
list.addEventListener('scroll',()=>{if(cursor<shown.length&&list.scrollHeight-list.scrollTop-list.clientHeight<450)nextPage()})
function drawList(rows){
 if(sort===1)rows=rows.slice().sort((x,y)=>y.u-x.u)
 if(sort===2)rows=rows.slice().sort((x,y)=>x.n.localeCompare(y.n,'ru'))
 shown=rows;cursor=0
 $('#heading').textContent=requirements.includes('off')?'По адресу':onlyFav?'Избранное':query.value||region||kind.length||level||popularity||requirements.length?'Найдено':'На карте'
 $('#total').textContent=fmt(rows.length)
 list.replaceChildren();list.scrollTop=0
 if(rows.length)nextPage()
 else if(catalogReady){
  const empty=onlyFav&&!fav.size
  list.innerHTML='<div class="noresults">'+ico(empty?'heart':'search')+'<h3>'+(empty?'Пока нет избранных мест':subset.length?'Здесь нет подходящих мест':'Ничего не найдено')+'</h3><p>'+(empty?'Нажмите на сердечко в карточке, чтобы сохранить место на этом устройстве.':subset.length?'Попробуйте отдалить карту.':'Измените запрос или уберите часть фильтров.')+'</p><button class="primary" data-reset="'+(subset.length?'show':'reset')+'">'+(empty?'Вернуться к карте':subset.length?'Показать все результаты':'Сбросить фильтры')+'</button></div>'
 }
}
function draw(){
 markers.clearLayers()
 const size=map.getSize(),z=map.getZoom(),groups=[],bounds=map.getBounds().pad(.1)
 const south=bounds.getSouth(),north=bounds.getNorth(),west=bounds.getWest(),east=bounds.getEast()
 const narrow=mobile(),visible=[]
 const large=html.classList.contains('big')
 const radius=z>=12?(large?58:50):narrow?58:65
 const grid=new Map()
 for(const x of subset){
  if(x.off||x.y<south||x.y>north||x.x<west||x.x>east)continue
  const p=map.latLngToContainerPoint([x.y,x.x])
  if(p.x>=0&&p.x<=size.x&&p.y>=0&&p.y<=size.y)visible.push(x)
  const gx=Math.floor(p.x/radius),gy=Math.floor(p.y/radius)
  let hit=null,best=radius
  for(let a=gx-1;a<=gx+1;a++)for(let b=gy-1;b<=gy+1;b++){
   const nearby=grid.get(a+','+b)
   if(!nearby)continue
   for(const g of nearby){
    const d=Math.hypot(p.x-g.x,p.y-g.y)
    if(d<best){best=d;hit=g}
   }
  }
  if(hit){hit.items.push(x)}
  else{
   const group={x:p.x,y:p.y,items:[x]},cell=gx+','+gy
   groups.push(group)
   const bucket=grid.get(cell)
   if(bucket)bucket.push(group)
   else grid.set(cell,[group])
  }
 }
 for(const g of groups){
  let a=g.items,n=a.length,x=a[0],solo=n===1
  const pt=solo?[x.y,x.x]:map.containerPointToLatLng([g.x,g.y])
  const label=solo?x.n+' · '+cats[x.k][0]:'Объектов в группе — '+n
  const m=L.marker(pt,{icon:L.divIcon({className:'spot',iconSize:solo?[46,46]:[50,50],iconAnchor:solo?[23,40]:[25,25],html:solo?'<span class="pin" style="'+styleCat(x.k)+'">'+ico(x.k)+'</span>':'<span class="group '+(n>99?'multi':'')+'">'+fmt(n)+'</span>'}),title:label,keyboard:true,riseOnHover:true})
  m.on('click',()=>{if(solo){showCard(x.id,m.getElement());return}
   closeCard();if(z>=17){openDialog('Места рядом',a.map(card).join(''));return}
   const target=Math.min(18,z+2);map.setView(pt,target,{animate:false})
  }).addTo(markers)
  m.getElement().setAttribute('aria-label',label)
  if(solo){m.getElement().dataset.point=x.id}
 }
 if(!focusId)drawList((query.value||onlyFav||region||level||popularity||requirements.length||kind.length)?subset:visible)
}
function fit(rows=subset){
 rows=rows.filter(x=>!x.off)
 if(!rows.length){draw();return}
 const b=L.latLngBounds(rows.map(x=>[x.y,x.x]))
 const size=map.getSize()
 const pad=[Math.min(48,Math.floor(size.x/6)),Math.min(48,Math.floor(size.y/6))]
 map.fitBounds(b,{padding:pad,maxZoom:rows.length===1?13:12,animate:false})
 draw()
}
function filter(){
 if(!catalogReady&&query.value)return
 if(!focusId)clearHighlight()
 const words=norm(query.value).split(' ').filter(Boolean)
 const terms=words.length>1?words.filter(t=>t!=='и'&&t!=='в'&&t!=='на'):words
 subset=(onlyFav?allPlaces:requirements.includes("off")?extra:places).filter(x=>(!sitesOnly||x.w)&&(!onlyFav||fav.has(x.id))&&matchesRegion(x)&&(!kind.length||kind.includes(x.k))&&(!level||x.u===level)&&matchesPopularity(x)&&requirements.every(k=>!!x[k])&&terms.every(t=>searchKey(x).includes(t)))
 if(words.length>1){
  const phrase=' '+words.join(' ')+' '
  const exact=subset.filter(x=>(' '+norm(x.n+' '+(x.aliases||''))+' ').includes(phrase))
  if(exact.length)subset=exact
 }
 $('#sitesOnly').setAttribute('aria-pressed',String(sitesOnly));$('#emptyQuery').hidden=!query.value
 const n=kind.length+requirements.length
 $('#category b').textContent=n;$('#category b').hidden=!n;$('#category').classList.toggle('active',!!n)
 shortLabels()
 $('#popularity').classList.toggle('active',!!popularity)
 $('#popularity').setAttribute('aria-pressed',String(!!popularity))
 $('#interest').classList.toggle('active',!!level)
 $('#region span').textContent=regionLabel();$('#region').classList.toggle('active',!!region)
 syncNav();backState()
 draw()
}
const mapPane=$('#mapPane'),find=$('#find'),listSheet=$('#listSheet'),listToggle=$('#toggleList')
function syncLayout(){
 const compact=mobile()
 const cardOpen=Boolean(focusId)
 mapPane.inert=compact&&(expand||cardOpen)
 find.inert=cardOpen
 listSheet.inert=cardOpen
 list.inert=compact&&!expand
}
function expandList(on){
 expand=on&&mobile()
 body.classList.toggle('expanded',expand)
 listToggle.innerHTML=expand?'Карта'+ico('map'):'Список'+ico('up')
 listToggle.setAttribute('aria-expanded',String(expand))
 syncLayout()
 map.invalidateSize()
 if(expand)list.scrollTop=0
 backState()
}
function closeCard(){
 if(!focusId)return
 const active=detail.contains(document.activeElement)
 focusId=null;gallery=null;syncLayout();body.classList.remove('detail','detail-map');detail.hidden=true;detail.replaceChildren();clearHighlight()
 map.invalidateSize({debounceMoveend:true})
 draw();while(lastScroll>list.scrollHeight-list.clientHeight&&cursor<shown.length)nextPage();if(lastScroll)list.scrollTop=lastScroll
 if(active&&returnFocus){
  const opener=$(returnFocus)
  const target=opener&&!opener.closest('[inert]')?opener:(mobile()?listToggle:query)
  target.focus({preventScroll:true})
 }
 returnFocus=null;backState()
}
function clearHighlight(){
 if(highlight){highlight.remove();highlight=null}
}
function highlightPlace(place,reveal){
 clearHighlight()
 if(place.off)return
 const position=L.latLng(place.y,place.x)
 highlight=L.marker(position,{interactive:false,keyboard:false,zIndexOffset:10000,
  icon:L.divIcon({className:'chosen',iconSize:[48,48],iconAnchor:[24,41],
   html:'<span class="pin" style="'+styleCat(place.k)+'">'+ico(place.k)+'</span>'})}).addTo(map)
 if(!reveal)return
 map.invalidateSize({debounceMoveend:true})
 const size=map.getSize(),point=map.latLngToContainerPoint(position)
 const x=Math.min(40,size.x/4),y=Math.min(64,size.y/4)
 if(point.x<x||point.x>size.x-x||point.y<y||point.y>size.y-y)map.panTo(position,{animate:false})
}
let lastScroll=0,returnFocus=null
function dataSourceLabel(url){
 const host=url?new URL(url).hostname:''
 if(host.endsWith('belbooking.by'))return 'Belbooking'
 if(host.endsWith('agro-usadba.by'))return 'Агроусадьба.by'
 if(host.endsWith('overturemaps.org'))return 'Overture Maps'
 if(host.endsWith('katalogturbaz.ru'))return 'Каталог турбаз'
 if(host==='tourism.fsa.gov.ru')return 'Реестр Росаккредитации'
 return 'Источник данных'
}
function featureCard(x){
 if(!x.features?.length)return ''
 const details=x.features.map(group=>'<p>'+group.items.map(esc).join(' · ')+' <a target="_blank" rel="noopener noreferrer" href="'+esc(group.source)+'" aria-label="Источник сведений об условиях отдыха">Источник</a></p>').join('')
 return '<section class="assessment amenities"><h3>Условия отдыха</h3>'+details+'</section>'
}
let gallery,galleryRequest
function extraPhotos(){
 if(!galleryRequest){
  galleryRequest=loadCatalogFile('gallery',value=>value&&typeof value==='object'&&!Array.isArray(value))
   .catch(()=>{galleryRequest=null;return {}})
 }
 return galleryRequest
}
function showGallery(place){
 const state={id:place.id,name:place.n,urls:place.i||[],failed:new Set(),current:null,source:null,credits:{}}
 gallery=state
 renderGallery(state)
 extraPhotos().then(entries=>{
  if(gallery!==state||focusId!==state.id)return
  const entry=entries[state.id]
  if(!entry)return
  state.urls=[...new Set([...state.urls,...entry.extra])].slice(0,4)
  state.credits=entry.credits||{}
  state.source=Object.values(state.credits).some(credit=>credit.file===entry.source)?null:entry.source
  renderGallery(state)
 })
}
function renderGallery(state,step=0){
 if(!state||gallery!==state||focusId!==state.id)return
 const urls=state.urls.filter(url=>!state.failed.has(url))
 const current=urls.indexOf(state.current)
 const index=urls.length?(Math.max(0,current)+step+urls.length)%urls.length:0
 const url=urls[index]
 const photo=detail.querySelector('[data-gallery-photo]')
 const multiple=urls.length>1
 const nav=detail.querySelector('[data-gallery-nav]')
 const credit=state.credits[url]
 const source=nav.querySelector('[data-gallery-source]')
 const license=nav.querySelector('[data-gallery-license]')
 const publicDomain=nav.querySelector('[data-gallery-public-domain]')
 const count=nav.querySelector('[data-gallery-count]')
 nav.hidden=!url||!(multiple||state.source||credit)
 nav.querySelectorAll('[data-gallery-step]').forEach(button=>button.hidden=!multiple)
 count.hidden=!multiple
 count.textContent=multiple?'Фото '+(index+1)+' из '+urls.length:''
 source.hidden=!(credit?.file||state.source)
 if(!source.hidden){
  source.href=credit?.file||state.source
  source.textContent=credit?.author?'Фото · '+credit.author:'Источник фото'
 }
 license.hidden=!credit?.licenseUrl
 if(!license.hidden){license.href=credit.licenseUrl;license.textContent=credit.license}
 publicDomain.hidden=!credit?.license||!license.hidden
 if(!publicDomain.hidden)publicDomain.textContent='Общественное достояние'
 if(state.current===url)return
 state.current=url
 photo.querySelector('img')?.remove()
 if(!url)return
 const img=document.createElement('img')
 img.alt=state.name+' — фото '+(index+1)
 img.decoding='async'
 const failed=()=>{
  if(gallery!==state||state.current!==url||!img.isConnected)return
  state.failed.add(url)
  renderGallery(state,index)
 }
 img.onerror=failed
 img.onload=()=>{if(img.naturalWidth<72||img.naturalHeight<52)failed()}
 photo.append(img)
 img.src=url
}
function showCard(id,opener=document.activeElement){
 const x=byId.get(id);if(!x)return
 const fromList=opener?.dataset.open===id
 if(dialog.open)dialog.close()
 lastScroll=list.scrollTop
 if(!focusId){
  returnFocus=fromList?'[data-open="'+id+'"]':'[data-point="'+id+'"]'
 }
 focusId=id;syncLayout();haptic();body.classList.add('detail');body.classList.toggle('detail-map',fromList&&!x.off);detail.hidden=false
 if(mobile())detail.parentElement.scrollTop=0
 const osm=x.source||'https://www.openstreetmap.org/'+({n:'node',w:'way',r:'relation'})[x.id[0]]+'/'+id.slice(1)
 const row=(icon,value,url,empty,field)=>{
  if(!value)return '<div class="row off">'+ico(icon)+empty+'</div>'
  const link='<a class="row" href="'+esc(url)+'" '+(icon==='globe'?'target="_blank" rel="noopener noreferrer"':'')+'>'+ico(icon)+'<span>'+esc(value)+'</span>'+(icon==='globe'?ico('link'):'')+'</a>'
  if(!field)return link
  const label=field==='e'?'Скопировать почту':'Скопировать номер телефона'
  return '<div class="contact-row">'+link+'<button type="button" class="contact-copy" data-copy-contact="'+field+'" title="'+label+'" aria-label="'+label+'. '+esc(value)+'">'+ico('copy')+'</button></div>'
 }
 const evidence=[x.reg?'Действующая запись в реестре · '+esc(x.reg):'',x.same?'Телефон и почта найдены на сайте.':x.tp?'Телефон найден на сайте.':x.te?'Почта найдена на сайте.':'',x.mx?'У домена есть почтовый сервер.':'',x.off?'Точные координаты не установлены.':''].filter(Boolean).join('<br>')
 const origin=(url,label)=>url?'<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+label+'</a>':''
 const extraLinks=[origin(x.registry,'Реестр'),origin(x.catalog,dataSourceLabel(x.catalog)),origin(x.lodgingSource&&x.lodgingSource!==x.source&&x.lodgingSource!==x.catalog?x.lodgingSource:'','Формат проживания'),origin(x.moreSource,'Дополнительный источник'),origin(x.interestSource,'Основание оценки'),origin(x.association,'ЕАРАЗА'),origin(x.geo,'Расположение')].filter(Boolean).map(a=>' · '+a).join('')
 const contactLinks=[origin(x.contactSources?.p,'Источник телефона'),origin(x.contactSources?.e,'Источник почты')].filter(Boolean).join(' · ')
 const reason=typeof x.b==='string'?x.b:reasons[x.b]
 detail.innerHTML='<div class="hero"><span class="photo" data-gallery-photo style="'+styleCat(x.k)+'">'+ico(x.k)+'</span><button class="close" aria-label="Назад" data-close>'+ico('back')+'</button>'+heart(x)+'</div><div class="gallery-nav" data-gallery-nav role="group" aria-label="Фотогалерея" hidden><button type="button" class="secondary" data-gallery-step="-1" aria-label="Предыдущее фото">'+ico('back')+'</button><span data-gallery-count aria-live="polite"></span><button type="button" class="secondary gallery-next" data-gallery-step="1" aria-label="Следующее фото">'+ico('back')+'</button><div class="gallery-credit"><a data-gallery-source target="_blank" rel="noopener noreferrer" hidden>Источник фото</a><a data-gallery-license target="_blank" rel="noopener noreferrer" hidden></a><span data-gallery-public-domain hidden></span></div></div><div class="info">'+category(x)+'<h2 id="detailTitle">'+esc(x.n)+'</h2>'+addressLine(x)+'<div class="assessment">'+rating(x.u,true)+'<p>'+esc(reason)+'</p><div class="explain">'+(x.b===9?'Низкая уверенность. ':'')+'Прогноз по открытым данным. Покупка не подтверждена.</div></div>'+attendanceCard(x)+attendanceReports(x)+featureCard(x)+row('tel',x.p2?'Отдел продаж · '+x.p:x.p,'tel:'+x.p?.replace(/[^+0-9]/g,''),'Телефон не найден','p')+(x.p2?row('tel','Ресепшен · '+x.p2,'tel:'+x.p2.replace(/[^+0-9]/g,''),'','p2'):'')+row('mail',x.e,'mailto:'+x.e,'Почта не найдена','e')+row('globe',x.w?new URL(x.w).hostname.replace(/^www\./,''):'',x.w,'Нет проверенной ссылки на сайт')+'<p class="meta">'+(evidence?evidence+'<br>':'')+(contactLinks?contactLinks+'<br>':'')+(x.v?'На сайте есть дата 2026 или 2027 года и информация о посещении или бронировании.':x.w?'Сайт открывался при проверке. Режим работы уточняйте у организации.':x.reg?'График приёма гостей нужно уточнить.':'Работа площадки не подтверждена.')+' Уточните актуальность по телефону.<br>Данные на '+(x.cc==='BY'?'22.12.2026':'21.12.2026')+' · <a target="_blank" rel="noopener" href="'+esc(osm)+'">'+(dataSourceLabel(x.source))+'</a>'+extraLinks+(x.about?' · <a target="_blank" rel="noopener" href="'+esc(x.about)+'">Об отеле</a>':'')+'</p><button class="secondary wide" data-spot>'+ico('pin')+'Показать на карте</button></div>'
 showGallery(x)
 detail.scrollTop=0;detail.querySelector('[data-close]').focus({preventScroll:true})
 highlightPlace(x,fromList)
 if(x.off){
  const btn=detail.querySelector('[data-spot]')
  btn.outerHTML='<a class="secondary wide" target="_blank" rel="noopener noreferrer" href="https://yandex.ru/maps/?text='+encodeURIComponent([x.r,x.a,x.n].filter(Boolean).join(', '))+'">'+ico('pin')+'Найти адрес на карте</a>'
  backState();return
 }
 backState()
}
function reset(goHome=false){
 if(dialog.open)dialog.close();closeCard();clearTimeout(searchTimer)
 query.value='';kind=[];level=0;popularity=0;attendanceMode='all';region='';requirements=[];onlyFav=false;sort=0;sitesOnly=false
 if(goHome){expandList(false);map.setView([55.78,37.61],9,{animate:false})}
 filter()
}
function openDialog(title,content,actions=''){
 $('#dialogNotice').hidden=true
 $('.dialogHead h2').textContent=title;$('#content').innerHTML=content;$('#actions').innerHTML=actions
 if(!dialog.open)dialog.showModal()
 $('#content').scrollTop=0;backState()
}
function option(label,action,value,selected=false,symbol='',count=null,tick=false){
 return '<button class="option '+(selected?'chosenOpt':'')+'" data-'+action+'="'+esc(value)+'" aria-pressed="'+selected+'">'+symbol+'<span>'+esc(label)+'</span>'+(count===null?'':'<em>'+fmt(count)+'</em>')+(tick?'<span class="tick">'+(selected?ico('check'):'')+'</span>':selected?ico('check'):'')+'</button>'
}
let pending=[]
function filters(){
 pending=[...kind,...requirements,...(sitesOnly?['w']:[])]
 const row=(k,name,icon='')=>option(name,'choose',k,pending.includes(k),icon,cats[k]?0:null,true)
 openDialog('Фильтры','<h3>Данные об объекте</h3>'+[['full','Все контакты и фото'],['new','Добавлены при обновлении'],['reg','Действующая запись в реестре'],['same','Телефон и почта есть на сайте'],['v','На сайте есть дата и условия посещения'],['w','С доступным сайтом'],['p','С телефоном'],['e','С электронной почтой'],['i','С фотографией'],['off','Отдельный список без координат']].map(([k,v])=>row(k,v)).join('')+'<h3>Категории</h3><p id="coverage"></p>'+Object.entries(cats).map(([k,v])=>row(k,v[1],'<i style="color:'+v[2]+'">'+ico(k)+'</i>')).join(''),'<button class="secondary" data-clear>Сбросить</button><button class="primary" data-apply>Применить</button>')
 refreshCounts()
}
function refreshCounts(){
 const choices=pending.filter(k=>!cats[k])
 const words=norm(query.value).split(' ').filter(t=>t&&!['и','в','на'].includes(t))
 const rows=(onlyFav?allPlaces:choices.includes("off")?extra:places).filter(x=>(!onlyFav||fav.has(x.id))&&matchesRegion(x)&&(!level||x.u===level)&&matchesPopularity(x)&&words.every(t=>searchKey(x).includes(t)))
 const eligible=rows.filter(x=>choices.every(k=>!!x[k]))
 for(const el of $$('#content [data-choose] em')){
  const k=el.closest('[data-choose]').dataset.choose
  const n=eligible.filter(x=>x.k===k).length,total=rows.filter(x=>x.k===k).length
  el.textContent=choices.length?fmt(n)+' из '+fmt(total):fmt(total)
 }
 $('#coverage').textContent=choices.length?'Первое число показывает, сколько мест подходит под выбранные условия. Второе — сколько всего по вашему запросу.':'Показаны все места по вашему запросу.'
 if(choices.length===1&&choices[0]==='w')$('#coverage').textContent='Первое число показывает места с сайтом. Снимите отметку «С доступным сайтом», чтобы увидеть остальные.'
}
function regionsDialog(){
 openDialog('Выберите страну или регион','<div class="search">'+ico('search')+'<input id="regionSearch" placeholder="Найти страну или регион" aria-label="Найти страну или регион"></div><div id="regionList"></div>')
 const update=()=>{
  const text=norm($('#regionSearch').value)
  const matchBy=/беларус|белорус|belarus/.test(text)
  const regionsOf=entries=>entries.filter(r=>!text||matchBy&&byRegions.has(r)||norm(r+(r==='Московская область'?' Подмосковье':'')).includes(text)).map(r=>option(r,'region',r,region===r,'',regions[r])).join('')
  const by=regionsOf(sortedRegions.filter(r=>byRegions.has(r)))
  const others=regionsOf(sortedRegions.filter(r=>!byRegions.has(r)))
  const country=(!text||matchBy||by)?'<h3>Беларусь</h3>'+option('Вся Беларусь','region','country-by',region==='country-by','',belarus.length)+by:''
  const combined=(!text?option('Все регионы','region','',!region,'',places.length):'')+country+(others?'<h3>Другие регионы</h3>'+(!text?option('Все остальные регионы','region','other-regions',region==='other-regions','',places.length-belarus.length):'')+others:'')
  $('#regionList').innerHTML=combined||'<p>Регион не найден в этой выборке.</p>'
 }
 update();$('#regionSearch').oninput=update
}
const DAY_MS=86_400_000
const parkGroups={urban:'городских парков',nature:'природных парков',national:'национальных парков',theme:'парков развлечений'}
const estimateMonth=365.25/12
const isEstimated=p=>p.attendance?.method==='estimate'
function attendanceAverage(report){
 if(report.method==='estimate')return {day:report.day,month:report.day*estimateMonth}
 if(report.reported)return {day:report.annual/365.25,month:report.annual/12,period:'за типичный год по оценке, опубликованной в '+report.reported+' году'}
 if(report.year){
  const from=Date.UTC(report.year,0,1), to=Date.UTC(report.year+1,0,1)
  return {day:report.annual/((to-from)/DAY_MS),month:report.annual/12,period:'за '+report.year+' год'}
 }
 const start=new Date(report.start), end=new Date(report.end)
 const months=(end.getUTCFullYear()-start.getUTCFullYear())*12+end.getUTCMonth()-start.getUTCMonth()+1
 const dateFmt=new Intl.DateTimeFormat('ru-RU',{dateStyle:'short',timeZone:'UTC'})
 return {day:report.count/((end-start)/DAY_MS+1),month:report.count/months,period:'за период '+dateFmt.format(start)+' — '+dateFmt.format(end)}
}
function parkPopularity(x){
 if(!x.attendance)return 5
 const {day}=attendanceAverage(x.attendance)
 return day>=1000?3:day>=100?2:1
}
function matchesPopularity(x){
 return !popularity||(x.k==='park'&&matchesAttendanceMode(x)&&(popularity===4||parkPopularity(x)===popularity))
}
function matchesAttendanceMode(x){
 if(attendanceMode==='all')return true
 if(attendanceMode==='reports')return Boolean(x.attendanceReports?.length)
 return !!x.attendance&&(attendanceMode==='model' ? isEstimated(x) : !isEstimated(x))
}
function formatEstimate(n){return fmt(Math.max(1,Number(n.toPrecision(2))))}
function attendanceFigures(day,month){
 return '<dl><div><dt>В день</dt><dd>≈ '+formatEstimate(day)+'</dd></div><div><dt>В месяц</dt><dd>≈ '+formatEstimate(month)+'</dd></div></dl>'
}
function modelCard(x){
 const a=x.attendance
 const context=a.city?'Ближайший населённый пункт по модели — '+esc(a.city)+' (около '+formatEstimate(a.population)+' жителей, '+fmt(a.distance)+' км по прямой). ':'Поблизости нет подходящего населённого пункта в справочнике. '
 const details=a.group==='urban'
  ? (a.assumed?'Для расчёта принят условный охват 600 жителей. ':'')+
    'В модели заложено '+fmt(a.rate)+' посещений парков на жителя в год. На этот парк приходится '+fmt(Number((100*a.share).toPrecision(2)))+'% расчётного потока с учётом числа и размера соседних парков. Поправка по опубликованным данным — ×'+fmt(a.factor)+'. '+
    (a.features?'Признаки парка — '+esc(a.features.replaceAll(';',','))+'. ':'')
  : 'Медиана годовых посещений по '+fmt(a.peers)+' аналогам из группы «'+esc(parkGroups[a.group])+'» с близким населением рядом с парком. '
 const borrowed=a.foreignBenchmark?' Для калибровки использованы в том числе данные парков за пределами Беларуси.':''
 const special=['Донецкая область','Луганская область','Запорожская область','Херсонская область'].includes(x.r)?' Данные о населении и доступности могут заметно отличаться от текущих.':''
 const day=fmt(a.lo)+'–'+fmt(a.hi)
 const month=formatEstimate(a.lo*estimateMonth)+'–'+formatEstimate(a.hi*estimateMonth)
 return '<section class="assessment attendance"><h3>Посещаемость</h3><p class="attendance-tag">Модельная оценка · низкая уверенность</p>'+attendanceFigures(a.day,a.day*estimateMonth)+'<p class="explain">Диапазон '+day+' в день и '+month+' в месяц.</p><p><strong>'+popularityLabels[parkPopularity(x)]+' популярность по оценке</strong></p><details class="attendance-method"><summary>Как рассчитано</summary><p class="explain">'+context+details+'Фактический поток может выходить за диапазон.'+borrowed+special+' <a target="_blank" rel="noopener noreferrer" href="'+esc(a.source)+'">GeoNames</a></p></details></section>'
}
function attendanceCard(x){
 if(x.k!=='park')return ''
 const a=x.attendance
 if(isEstimated(x))return modelCard(x)
 if(!a)return '<section class="assessment attendance"><h3>Посещаемость</h3><dl><div><dt>В день</dt><dd>Нет данных</dd></div><div><dt>В месяц</dt><dd>Нет данных</dd></div></dl><p class="explain">Популярность не определена. Подходящая статистика по парку не найдена.</p></section>'
 const {day,month,period}=attendanceAverage(a)
 const label=popularityLabels[parkPopularity(x)]
 return '<section class="assessment attendance"><h3>Посещаемость</h3><p class="attendance-tag">Опубликованные данные</p>'+attendanceFigures(day,month)+'<p><strong>'+label+' популярность</strong></p><p class="explain">Среднее число посещений '+esc(period)+'. '+(a.publisher?esc(a.publisher)+'. ':'')+(a.note?esc(a.note)+' ':a.year||a.reported?'Поток зависит от сезона. ':'Оценка относится к указанным месяцам. ')+'<a target="_blank" rel="noopener noreferrer" href="'+esc(a.source)+'">Источник</a></p></section>'
}
function attendanceReports(x){
 return (x.attendanceReports||[]).map(report=>{
  const values=report.year?{...report,annual:report.count}:report
  const {day,month,period}=attendanceAverage(values)
  return '<section class="assessment attendance"><h3>'+esc(report.label)+'</h3><p class="attendance-tag">Отдельный опубликованный показатель</p><p><strong>'+fmt(report.count)+'</strong> '+esc(period)+'</p>'+attendanceFigures(day,month)+'<p class="explain">'+esc(report.publisher)+'. '+esc(report.note)+' <a target="_blank" rel="noopener noreferrer" href="'+esc(report.source)+'">Источник</a></p></section>'
 }).join('')
}
function popularityDialog(){
 const parks=places.filter(x=>x.k==='park'&&matchesRegion(x)&&matchesAttendanceMode(x))
 const modes=[['all','Все данные'],['published','Посещения парка по публикациям'],['reports','Отдельные показатели'],['model','Только оценки']]
 openDialog('Популярность парков','<h3>Источник посещаемости</h3>'+modes.map(([k,label])=>option(label,'attendance-mode',k,attendanceMode===k)).join('')+'<h3>Уровень</h3>'+[0,4,3,2,1].map(p=>option(popularityLabels[p],'popularity',p,p===popularity,p>0&&p<4?ico('bars'):'',p?parks.filter(x=>p===4||parkPopularity(x)===p).length:null)).join('')+ '<p>Отдельные показатели включают, например, посещения аттракционов. Высокая — от 1 000 посещений в день. Средняя — от 100 до 999. Низкая — меньше 100. У модельных оценок возможна большая погрешность.</p>')
}
function interestDialog(){
 openDialog('Интерес к альпакам',[0,3,2,1].map(u=>option(levels[u],'level',u,level===u,u?'<span class="u'+u+'" style="color:var(--tone)"><span class="signal"><i></i><i></i><i></i></span></span>':'')).join('')+'<p>Это оценка по открытым данным. Даже сильный интерес не означает, что организация готова купить альпак.</p>')
}
function help(){
 openDialog('Как пользоваться','<h3>1. Найдите место</h3><p>Чтобы открыть Беларусь, нажмите «Все регионы» и выберите «Вся Беларусь» либо конкретную область. В фильтрах выберите «Все контакты и фото», чтобы оставить места с телефоном, почтой, сайтом и фотографией. Для адресов без точной метки включите «Отдельный список без координат». Поиск по названию, городу и региону охватывает все записи. Фильтры и поиск сохраняют центр и масштаб карты. Кнопка с четырьмя уголками показывает всю выборку. Перемещайте карту пальцем. Нажмите на кружок с числом, чтобы увидеть места рядом.</p><h3>2. Откройте карточку</h3><p>Нажмите на цветную метку или название в списке. Нажмите на адрес, чтобы скопировать его. Номер телефона открывает набор номера, почта — письмо. Чтобы скопировать телефон или почту, нажмите значок справа. Сердечко сохраняет место на этом устройстве.</p><h3>3. Оцените интерес к альпакам</h3><p>Сильный — есть сведения об альпаках, ферме или содержании животных. Умеренный — подходит формат отдыха, но условия нужно уточнить. Слабый — мало признаков спроса или недостаточно данных. Это прогноз, владельцев о закупках не опрашивали.</p><h3>Какие данные есть</h3><p>На карте '+fmt(places.length)+' мест. Полных карточек — '+fmt(places.filter(x=>x.full).length)+'. Отдельно есть '+fmt(extra.length)+' адресов без метки. У '+fmt(places.filter(x=>x.w).length)+' загрузился тематический сайт. Фильтр признаков работы ищет на странице дату 2026 или 2027 года и сведения о бронировании или посещении. Год может быть в подвале сайта.</p><p>Выборка неполная. Часть мест могла закрыться. Для сверки использованы <a href="https://tourism.fsa.gov.ru/ru/resorts/showcase/hotels" target="_blank" rel="noopener">реестр Росаккредитации</a>, <a href="https://katalogturbaz.ru/map-of-turbaz" target="_blank" rel="noopener">Каталог турбаз</a>, ЕАРАЗА, OpenStreetMap, Overture Maps и сайты организаций. Запись в реестре не гарантирует, что сегодня принимают гостей. Звонков и отправки писем не было. Возможны ошибки, изображения могут быть рекламными. Сведения по Беларуси собраны 22 декабря 2026 года.</p><p>Увеличить шрифт можно кнопкой «Аа». Нажмите на логотип, чтобы вернуться к началу.</p>','<button class="primary" data-done>Понятно</button>')
}
$('#legend').onclick=()=>openDialog('Обозначения','<p>Нажмите на категорию, чтобы оставить на карте только эти места.</p>'+Object.entries(cats).map(([k,v])=>option(v[1],'legend',k,kind.length===1&&kind[0]===k,'<i style="background:'+v[2]+';color:white;border-radius:100%;padding:7px">'+ico(k)+'</i>',places.filter(x=>x.k===k).length)).join('')+'<p>Зелёный кружок с числом объединяет несколько мест. Нажмите на него, чтобы приблизить карту.</p>','<button class="primary" data-legend="">Все категории</button>')
$('#category').onclick=filters;$('#popularity').onclick=popularityDialog;$('#interest').onclick=interestDialog;$('#region').onclick=regionsDialog;$('#help').onclick=help
$('#sort').onclick=()=>openDialog('Сортировка',['Сначала с подробной карточкой','Сначала с сильным интересом','По алфавиту'].map((t,i)=>option(t,'order',i,i===sort)).join(''))
$('#closeDialog').onclick=()=>dialog.close();dialog.onclose=backState
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)dialog.close()}})
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(tg&&a&&a.href.startsWith('https://')){e.preventDefault();tg.openLink(a.href);return}
 const b=e.target.closest('button');if(!b)return;const d=b.dataset
 if('favoriteDraft' in d){openFavoriteDraft(draftParts[Number(d.favoriteDraft)]);return}
 if('openBot' in d){tg.openTelegramLink(botChat);return}
 if(d.galleryStep){renderGallery(gallery,Number(d.galleryStep));return}
 if(d.copyAddress){
  const place=byId.get(d.copyAddress)
  if(place?.a)void copyText(addressText(place),'Адрес объекта','Адрес скопирован')
  return
 }
 if(d.copyContact){
  const place=byId.get(focusId),field=d.copyContact
  if(field==='e')void copyText(place?.e,'Электронная почта','Почта скопирована')
  if(field==='p'||field==='p2')void copyText(place?.[field],'Номер телефона','Номер телефона скопирован')
  return
 }
 if('fav' in d){changeFav(d.fav);return}
 if(d.open){clearTimeout(searchTimer);showCard(d.open,b);return}
 if('close' in d){closeCard();return}
 if('spot' in d){const x=byId.get(focusId);closeCard();expandList(false);fit([x]);highlightPlace(x,false);return}
 if('reset' in d){if(d.reset==='show'){expandList(false);fit()}else reset();return}
 if('done' in d){dialog.close();return}
 if('choose' in d){
  const k=d.choose,now=!pending.includes(k)
  pending=now?[...pending,k]:pending.filter(v=>v!==k)
  b.setAttribute('aria-pressed',String(now));b.classList.toggle('chosenOpt',now);b.querySelector('.tick').innerHTML=now?ico('check'):''
  refreshCounts();return
 }
 if('clear' in d){pending=[];$$('[data-choose]').forEach(b=>{b.classList.remove('chosenOpt');b.setAttribute('aria-pressed','false');b.querySelector('.tick').innerHTML='' });refreshCounts();return}
 if('order' in d){sort=+d.order;dialog.close();drawList(shown);if(sort===0)draw();return}
 if('region' in d){region=d.region;sitesOnly=false;query.value='';clearTimeout(searchTimer)}
 else if('level' in d)level=+d.level
 else if('attendanceMode' in d){
  attendanceMode=d.attendanceMode
  popularity=popularity||4
  kind=['park'];requirements=requirements.filter(k=>k!=='off');sitesOnly=false
  closeCard();filter();popularityDialog();return
 }
 else if('popularity' in d){
  popularity=+d.popularity
  if(popularity){kind=['park'];requirements=requirements.filter(k=>k!=='off');sitesOnly=false}
  else {kind=[];attendanceMode='all'}
 }
 else if('legend' in d){kind=d.legend?[d.legend]:[];if(d.legend!=='park'){popularity=0;attendanceMode='all'}}
 else if('apply' in d){kind=pending.filter(k=>cats[k]);sitesOnly=pending.includes("w");requirements=pending.filter(k=>!cats[k]&&k!=="w");if(!kind.includes("park")||requirements.includes("off")){popularity=0;attendanceMode='all'}}
 else return
 dialog.close();closeCard();filter();if(requirements.includes('off')&&mobile())expandList(true)
})
$('#favorites').onclick=()=>{if(onlyFav){expandList(false);reset();return}closeCard();clearTimeout(searchTimer);query.value='';kind=[];level=0;popularity=0;attendanceMode='all';region='';requirements=[];onlyFav=true;sitesOnly=false;filter();expandList(true)}
$('#brand').onclick=()=>reset(true)
$('#home').onclick=()=>{expandList(false);reset()}
$('#sitesOnly').onclick=()=>{closeCard();sitesOnly=!sitesOnly;filter();if(!subset.length)notice('Здесь нет доступных сайтов. Снимите отметку «С сайтом».')}
$('#plus').onclick=()=>map.zoomIn();$('#minus').onclick=()=>map.zoomOut()
$('#overview').onclick=()=>{closeCard();fit()}
$('#locate').onclick=()=>{
 const found=p=>{const c=[p.latitude,p.longitude];map.setView(c,11);if(window.myDot)window.myDot.remove();window.myDot=L.circleMarker(c,{radius:9,color:'white',fillColor:'#1474df',fillOpacity:1,weight:3}).addTo(map)}
 const fail=()=>notice('Не удалось определить место. Выберите регион вручную.')
 if(tg?.isVersionAtLeast('8.0')&&tg.LocationManager){const lm=tg.LocationManager;lm.init(()=>lm.isLocationAvailable?lm.getLocation(p=>p?found(p):fail()):fail());return}
 if(navigator.geolocation)navigator.geolocation.getCurrentPosition(p=>found(p.coords),fail,{timeout:8500});else fail()
}
listToggle.onclick=()=>expandList(!expand)
$('#skipMap').onclick=e=>{
 e.preventDefault()
 if(mobile())expandList(true)
 $('#heading').focus()
}
query.oninput=()=>{if(query.value)sitesOnly=false;clearTimeout(searchTimer);$('#emptyQuery').hidden=!query.value;searchTimer=setTimeout(filter,260)}
query.onkeydown=e=>{if(e.key==='Enter'){clearTimeout(searchTimer);query.blur();filter();if(catalogReady&&mobile())expandList(true)}}
$('#emptyQuery').onclick=()=>{query.value='';clearTimeout(searchTimer);filter();query.focus()}
function font(on){
 html.classList.toggle('big',on)
 $('#large').setAttribute('aria-pressed',String(on))
 requestAnimationFrame(()=>{shortLabels();map.invalidateSize();map.fire('textsizechange');draw()})
}
$('#large').onclick=()=>{const on=!html.classList.contains('big');store('large',on);font(on)}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open){e.preventDefault();goBack()}})
map.on('moveend',draw);map.on('click',()=>{if(focusId)closeCard();else{clearHighlight();query.blur()}})
window.addEventListener('resize',shortLabels)
mobileLayout.addEventListener('change',()=>{if(!mobile()&&expand)expandList(false);else syncLayout()})
const sizeObserver=new ResizeObserver(()=>map.invalidateSize({debounceMoveend:true}))
sizeObserver.observe($('#map'))
syncLayout()
const catalogFiles=$('#catalogFiles').dataset
function loadCatalogFile(name,valid=Array.isArray){
 const inline=$('#inline-'+name)
 if(inline)return Promise.resolve().then(()=>JSON.parse(inline.textContent))
 return new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  const key=name.toUpperCase()
  script.src=catalogFiles[name]
  script.fetchPriority='low'
  const finish=error=>{
   clearTimeout(timeout)
   script.remove()
   if(error||!valid(window[key]))reject(Error('catalog '+name))
   else resolve(window[key])
  }
  const timeout=setTimeout(()=>finish(true),36000)
  script.onload=()=>finish(false)
  script.onerror=()=>finish(true)
  document.head.append(script)
 })
}
function loadCatalog(){
 status.textContent='Загружаем все объекты…'
 retry.hidden=true
 Promise.all(['places','extra'].map(name=>loadCatalogFile(name))).then(([loadedPlaces,loadedExtra])=>{
  window.PLACES=places=loadedPlaces
  window.EXTRA=extra=loadedExtra
  indexPlaces()
  catalogReady=true
  status.hidden=true
  catalogControls.forEach(b=>b.disabled=false)
  filter()
  const sharedPlace=new URLSearchParams(location.search).get('place')
  const place=byId.get(sharedPlace)
  if(place){if(!place.off)fit([place]);showCard(place.id)}
 }).catch(()=>{
  status.textContent='Не удалось загрузить весь список.'
  retry.hidden=false
 })
}
catalogControls.forEach(b=>b.disabled=true)
retry.onclick=loadCatalog
font(saved('large',false));filter();window.initTelegram()
function loadAfterPaint(){requestAnimationFrame(()=>setTimeout(loadCatalog,0))}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',loadAfterPaint,{once:true})
else loadAfterPaint()
