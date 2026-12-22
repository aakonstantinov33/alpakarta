/* Canvas rendering of OpenMapTiles vector data. Tile coordinates have a 512 px extent on screen. */
function makeMap(){
 const map=L.map('map',{minZoom:1,maxZoom:18,zoomControl:false,attributionControl:false,worldCopyJump:false,preferCanvas:true,zoomSnap:1,zoomDelta:1,maxBounds:[[-85,-210],[85,270]],zoomAnimation:true}).setView([55.78,37.61],9)
 const credit=L.control.attribution({prefix:false,position:'bottomright'}).addTo(map)
 credit.addAttribution('<a href="https://openfreemap.org/" target="_blank">OpenFreeMap</a> · <a href="https://openmaptiles.org/" target="_blank">© OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright" target="_blank">© OpenStreetMap</a>')
 const bg='#f5f3ed',cache=new Map()
 let remote,cachedOverview
 function overviewTiles(){
  if(!cachedOverview){
   const parsed=document.readyState==='loading'
    ? new Promise(resolve=>document.addEventListener('DOMContentLoaded',resolve,{once:true}))
    : Promise.resolve()
   cachedOverview=parsed.then(()=>{
    const inline=document.querySelector('#inline-tiles')
    if(inline)return JSON.parse(inline.textContent)
    return new Promise((resolve,reject)=>{
      const script=document.createElement('script')
      const timeout=setTimeout(()=>finish(true),8000)
      function finish(error){
       clearTimeout(timeout)
       script.remove()
       if(error||!window.OTHER_TILES)reject(Error('overview tiles'))
       else resolve(window.OTHER_TILES)
      }
      script.src=document.querySelector('#catalogFiles').dataset.tiles
      script.onload=()=>finish(false)
      script.onerror=()=>finish(true)
      document.head.append(script)
     })
   })
   cachedOverview=cachedOverview.catch(error=>{cachedOverview=null;throw error})
  }
  return cachedOverview
 }
 const sources=()=>remote||(remote=fetch('https://tiles.openfreemap.org/planet',{signal:globalThis.AbortSignal?.timeout?.(4000)}).then(x=>x.json()).then(j=>j.tiles[0]).catch(()=>{remote=null;return 'https://tiles.openfreemap.org/planet/20261214_190122_pt/{z}/{x}/{y}.pbf'}))
 async function read(key){
  if(cache.has(key))return cache.get(key)
  const r=await fetch((await sources()).replace('{z}/{x}/{y}',key),{signal:globalThis.AbortSignal?.timeout?.(13500)})
  if(!r.ok)throw Error('tile')
  const b=new Uint8Array(await r.arrayBuffer())
  cache.set(key,b);if(cache.size>42)cache.delete(cache.keys().next().value)
  return b
 }
 function paint(ctx,tile,z,scale,dx,dy){
  ctx.fillStyle=bg;ctx.fillRect(0,0,512,512)
  const labels=[]
  function each(name,callback){
   const l=tile.layers[name];if(!l)return
   for(let i=0;i<l.length;i++){
    const f=l.feature(i),p=f.properties
    callback(f,p,p.class)
   }
  }
  function path(f,fill,stroke,w=1){
   const unit=512*scale/f.extent
   ctx.beginPath()
   for(const g of f.loadGeometry()){
    for(let i=0;i<g.length;i++){
     const a=g[i],x=a.x*unit-dx,y=a.y*unit-dy
     i?ctx.lineTo(x,y):ctx.moveTo(x,y)
    }
   }
   if(fill){ctx.fillStyle=fill;ctx.fill('evenodd')}
   if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke()}
  }
  each('landcover',(f,p,c)=>{const a={wood:'#d1eac9',grass:'#e0efd3',wetland:'#daf0db',ice:'#fff',sand:'#f7ebd8',farmland:'#f1f3eb',rock:'#e6e3dd'}[c];if(a)path(f,a)})
  each('landuse',(f,p,c)=>{let color={residential:'#ebeae5',industrial:'#e6e5e3',commercial:'#efebe7',retail:'#eee7e2',cemetery:'#d2e7cb',park:'#c1e3ba',grass:'#d8efd1',forest:'#c1e3ba'}[c];if(color)path(f,color)})
  each('park',(f,p,c)=>{if(f.type===3)path(f,'rgba(118,194,111,.12)')})
  each('waterway',(f,p,c)=>{if(c==='river'||z>=11)path(f,null,'#91ceee',c==='river'?(z>=12?3:1.55):1)})
  each('water',f=>path(f,'#9bd4f2'))
  if(z>12)each('building',f=>path(f,'#dedbd6','#d6d3ce',.5))
  ctx.lineJoin='round';ctx.lineCap='round'
  const roads=[]
  each('transportation',(f,p,c)=>{
   let rank=['motorway','trunk','primary','secondary','tertiary','minor','service','track','path'].indexOf(c)
   if(rank<0||rank>5&&z<12||rank>6&&z<14)return
   let w=[3.9,3.3,2.4,1.9,1.6,1.4,1.1,.85,.7][rank]*Math.max(.5,Math.min(4,1+(z-8)*.16))*scale
   roads.push([f,rank,w])
  })
  roads.sort((a,b)=>b[1]-a[1])
  for(const [f,r,w] of roads)if(r<=4)path(f,null,r<2?'#e1cfa6':'#dfddd4',w+1.25)
  for(const [f,r,w] of roads)path(f,null,r<2?'#ffdf95':'#fff',w)
  each('place',(f,p,c)=>{
   const rank=Number(p.rank??12)
   if(!['city','town','village','suburb','hamlet','neighbourhood','country','state'].includes(c)||c==='state'&&z>=6||c==='country'&&z>5||z<9&&c==='village'||z<12&&['suburb','hamlet','neighbourhood'].includes(c))return
   let name=p['name:ru']||p.name||p['name:latin'];if(!name)return
   const pt=f.loadGeometry()[0][0],u=512*scale/f.extent
   const x=pt.x*u-dx,y=pt.y*u-dy
   if(x<0||x>=512||y<0||y>=512)return
   const big=c==='city'&&rank<=4,mid=c==='city'||c==='town'
   const size=c==='country'?16:big?(z<6?16:24):mid?(rank<9?15:13):12
   labels.push({name,x,y,size,rank:rank+(mid?0:15),weight:big?700:mid?600:500})
  })
  if(z>=13)each('transportation_name',(f,p,c)=>{
   if(!p.name||f.type!==2||['path','service','track'].includes(c))return
   let line=f.loadGeometry()[0],pt=line[Math.floor(line.length/2)],u=512*scale/f.extent
   labels.push({name:p['name:ru']||p.name,x:pt.x*u-dx,y:pt.y*u-dy,size:11,weight:500,rank:80})
  })
  return labels
 }
 let raf
 const renderLabels=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{
  const rects=[],list=[],bounds=map.getPixelBounds(),z=map.getZoom()
 const textScale=document.documentElement.classList.contains('big')?1.25:1
  const pane=map.getPane('mapTitles')
  const origin=map.containerPointToLayerPoint([0,0])
  for(const t of Object.values(base._tiles)){
   if(!t.current||t.coords.z!==z||!t.el._names)continue
   for(const a of t.el._names){
    const x=t.coords.x*512+a.x-bounds.min.x,y=t.coords.y*512+a.y-bounds.min.y
    if(x<-90||y<-10||x>map.getSize().x+90||y>map.getSize().y+10)continue
    list.push({...a,x,y,size:Math.round(a.size*textScale)})
   }
  }
  const frag=document.createDocumentFragment(),seen=new Set()
  for(const a of list.sort((a,b)=>a.rank-b.rank)){
   const w=a.size*.3*a.name.length+10,h=a.size*.65+4
   if(seen.has(a.name)||rects.some(b=>Math.abs(a.x-b.x)<w+b.w&&Math.abs(a.y-b.y)<h+b.h))continue
   seen.add(a.name);rects.push({x:a.x,y:a.y,w,h})
   const el=document.createElement('span');el.textContent=a.name;el.className='maplabel'
   el.style.cssText='left:'+Math.round(origin.x+a.x)+'px;top:'+Math.round(origin.y+a.y)+'px;font-size:'+a.size+'px;font-weight:'+(textScale>1?Math.max(700,a.weight):a.weight)+';color:'+(textScale>1?'#17252e':a.size>=15?'#3b4651':a.size>=13?'#57616a':'#75817f')
   frag.append(el)
  }
  pane.replaceChildren(frag)
 })}
 map.createPane('mapTitles').style.cssText='pointer-events:none;z-index:340'
 const Base=L.GridLayer.extend({createTile(coords,done){
  const el=document.createElement('canvas'),d=Math.min(2,window.devicePixelRatio||1);el.width=el.height=512*d
  const ctx=el.getContext('2d');ctx.scale(d,d)
  const z=coords.z-1,source=Math.min(z,14),s=2**(z-source),x=Math.floor(coords.x/s),y=Math.floor(coords.y/s)
  const key=[source,x,y].join('/')
  const preview=s===1&&window.START_TILES?.[key]
  const vector=()=>read(key).then(data=>{
   el._names=paint(ctx,new VectorTile(new Pbf(data)),z,s,(coords.x%s)*512,(coords.y%s)*512)
   done(null,el);renderLabels()
  }).catch(()=>{
   const img=new Image()
   img.onload=()=>{ctx.drawImage(img,0,0,512,512);done(null,el)}
   img.onerror=()=>{el._failed=true;done(null,el);if(el.isConnected&&map.getZoom()===coords.z)document.querySelector('#mapError').hidden=false}
   img.src='https://tile.openstreetmap.org/'+z+'/'+coords.x+'/'+coords.y+'.png'
  })
  function drawPreview(tile){
   const img=new Image()
   img.onload=()=>{
    ctx.drawImage(img,0,0,512,512);el._names=tile[1]
    done(null,el);renderLabels()
   }
   img.onerror=vector
   img.src=tile[0]
  }
  if(preview)drawPreview(preview)
  else if(s===1&&window.OTHER_TILE_KEYS?.includes(key)){
   overviewTiles().then(tiles=>tiles[key]?drawPreview(tiles[key]):vector(),vector)
  }else vector()
  return el
 }})
 const base=new Base({tileSize:512,keepBuffer:1,updateWhenIdle:true}).addTo(map)
 map.on('moveend resize textsizechange',renderLabels)
 function updateFailure(){document.querySelector('#mapError').hidden=!Object.values(base._tiles).some(t=>t.current&&t.coords.z===map.getZoom()&&t.el._failed)}
 base.on('load',updateFailure);map.on('moveend',updateFailure)
 map.on('zoomstart',()=>map.getPane('mapTitles').replaceChildren())
 map.on('zoomend',renderLabels)
 document.querySelector('#mapError').onclick=()=>{document.querySelector('#mapError').hidden=true;base.redraw()}
 return map
}
