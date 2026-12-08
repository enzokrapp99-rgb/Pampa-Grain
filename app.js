const $=s=>document.querySelector(s),fmt=(n,d=2)=>n.toLocaleString('es-AR',{minimumFractionDigits:d,maximumFractionDigits:d});
document.querySelectorAll('[data-logo]').forEach(a=>a.prepend($('#logo').content.cloneNode(true)));
// Usuarios demo (en producción: autenticación en servidor)
const USERS={'agro.delsur@demo.com':{p:'pampa2026',n:'Agro del Sur S.A.',c:[['PG-2611','Soja',12000,'Rosario → Rotterdam','MV Paraná Star','2026-12-19','En tránsito'],['PG-2598','Harina de soja',8500,'San Lorenzo → Hai Phong','MV Golden Pampa','2027-01-07','Cargando'],['PG-2550','Maíz',20000,'Timbúes → Argel','MV Atlas Grain','2026-12-02','Entregado']]},
 'cooperativa.norte@demo.com':{p:'granos123',n:'Cooperativa Norte Ltda.',c:[['PG-2620','Trigo',15000,'Bahía Blanca → Jakarta','MV Southern Wheat','2027-01-15','En tránsito'],['PG-2604','Girasol',3000,'Necochea → Estambul','MV Euxinos','2026-12-28','Documentación']]}};
const G=[['Soja',372,335,1.2,24],['Maíz',198,180,-0.6,8.5],['Trigo',224,205,0.4,5.5],['Girasol',455,395,2.1,5.5],['Cebada',215,195,0,5.5],['Sorgo',192,172,-1.1,8.5],['Harina de soja',318,0,0.8,22.5],['Aceite de soja',1045,0,-0.3,22.5]];
const NAV=[['panel','Inicio'],['precios','Precios'],['fas','Calculadora FAS'],['cargas','Mis cargas'],['mapa','Mapa y documentación'],['news','Noticias'],['contacto','Contacto']];
let U=null,mapOk=false;
function login(e){e.preventDefault();const m=$('#le').value.trim().toLowerCase(),p=$('#lp').value,u=USERS[m];
 if(!m||!p)return $('#lerr').textContent='Completá correo y contraseña.';
 if(!u||u.p!==p)return $('#lerr').textContent='Credenciales incorrectas.';
 try{sessionStorage.setItem('pg',m)}catch(_){}start(m)}
function start(m){U=USERS[m];$('#login').style.display='none';$('#app').style.display='grid';$('#uname').textContent=U.n;$('#hola').textContent='Hola, '+U.n;renderCargas();dolar();setInterval(dolar,60000);go(location.hash.slice(1)||'panel')}
$('#lf').onsubmit=login;$('#out').onclick=()=>{try{sessionStorage.clear()}catch(_){}location.hash='';location.reload()};
$('#nav').innerHTML=NAV.map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('');
$('#nav').onclick=e=>{const k=e.target.dataset.k;if(k)go(k)};
function go(k){if(!NAV.some(n=>n[0]==k))k='panel';location.hash=k;document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id=='s-'+k));document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.k==k));if(k=='mapa')initMap();scrollTo(0,0)}
// Dólar en vivo (dolarapi.com)
async function dolar(){try{const r=await fetch('https://dolarapi.com/v1/dolares');const d=await r.json();
 $('#dol').innerHTML=d.map(x=>`<div class="card"><div class="mut">Dólar ${x.nombre}</div><div class="big">$${fmt(x.venta)}</div><div class="mut">Compra $${fmt(x.compra)}</div></div>`).join('');
 $('#dts').textContent='actualizado '+new Date().toLocaleTimeString('es-AR')}catch(e){$('#dts').textContent='sin conexión con dolarapi.com';if(!$('#dol').innerHTML)$('#dol').innerHTML='<div class="card mut">No se pudo obtener la cotización. Reintentando…</div>'}}
// Precios
$('#ptb').innerHTML=G.map(g=>`<tr><td>${g[0]}</td><td>US$ ${fmt(g[1],0)}</td><td>${g[2]?'US$ '+fmt(g[2],0):'—'}</td><td class="${g[3]>0?'up':g[3]<0?'dn':''}">${g[3]>0?'▲':g[3]<0?'▼':'='} ${fmt(Math.abs(g[3]),1)}%</td><td>${fmt(g[4],1)}%</td><td><button class="btn ghost" data-f="${g[0]}">Calcular FAS</button></td></tr>`).join('');
$('#ptb').onclick=e=>{const f=e.target.dataset.f;if(f){$('#fp').value=f;setP();go('fas')}};
// FAS
$('#fp').innerHTML=G.map(g=>`<option value="${g[0]}">${g[0]}</option>`).join('');
function setP(){const g=G.find(x=>x[0]==$('#fp').value);$('#ff').value=g[1];$('#fd').value=g[4];calc()}
function calc(){const f=+$('#ff').value||0,d=f*(+$('#fd').value||0)/100,g=+$('#fg').value||0,fas=Math.max(f-d-g,0),dl=+($('#dol .big')?.textContent.replace(/[$.]/g,'').replace(',','.'))||0;
 $('#fr').textContent='US$ '+fmt(fas);$('#fars').textContent=dl?`≈ $ ${fmt(fas*dl)} ARS/t (dólar oficial venta)`:'';
 $('#fbars').innerHTML=[['FAS',fas],['Derechos de exportación',d],['Fobbing',g]].map(([t,v])=>`<div class="mut">${t} · US$ ${fmt(v)}</div><div class="bar"><i style="width:${f?v/f*100:0}%;${t!='FAS'?'background:var(--red)':''}"></i></div>`).join('');
 $('#ftot').textContent='US$ '+fmt(fas*(+$('#ft').value||0),0)}
['#fp','#ff','#fd','#fg','#ft'].forEach(s=>$(s).oninput=s=='#fp'?setP:calc);setP();
// Cargas
const ST={'Entregado':'ok','En tránsito':'nv'};
function renderCargas(){$('#ctb').innerHTML=U.c.map(c=>`<tr><td>${c[0]}</td><td>${c[1]}</td><td>${fmt(c[2],0)}</td><td>${c[3]}</td><td>${c[4]}</td><td>${new Date(c[5]+'T12:00').toLocaleDateString('es-AR')}</td><td><span class="pill ${ST[c[6]]||''}">${c[6]}</span></td></tr>`).join('');
 const t=U.c.filter(c=>c[6]!='Entregado');$('#sum').innerHTML=`<div class="card"><div class="mut">Cargas activas</div><div class="big">${t.length}</div></div><div class="card"><div class="mut">Toneladas en camino</div><div class="big">${fmt(t.reduce((a,c)=>a+c[2],0),0)}</div></div><div class="card"><div class="mut">Próximo arribo</div><div class="big">${t.sort((a,b)=>a[5]<b[5]?-1:1)[0]?.[0]||'—'}</div></div>`}
// Mapa y documentación
const BASE=['Factura comercial','Packing list','Conocimiento de embarque (B/L)','Certificado fitosanitario SENASA'];
const C=[['China',35,104,['Certificado de origen ACE/MERCOSUR','Registro GACC del exportador','Certificado de calidad y peso','Protocolo fitosanitario bilateral']],
 ['Vietnam',16,107,['Certificado de origen','Certificado de fumigación','Certificado de calidad']],
 ['Países Bajos',52.1,5.3,['Certificado de origen','Cumplimiento EUDR (libre de deforestación)','Declaración de no OGM no aprobados en la UE','Certificado de calidad y peso']],
 ['Argelia',28,3,['Certificado de origen legalizado','Certificado de calidad y peso','Certificado de no radiactividad']],
 ['Indonesia',-2,118,['Certificado de origen','Certificado de fumigación','Registro de importador (API)']],
 ['Turquía',39,35,['Certificado de origen','Certificado de análisis (micotoxinas)','Certificado de calidad']],
 ['Brasil',-14,-52,['Certificado de origen MERCOSUR','Licencia de importación (Siscomex)','Análisis de plagas cuarentenarias']],
 ['India',21,78,['Certificado de origen','Permiso de importación','Certificado de fumigación con bromuro de metilo']],
 ['Egipto',26,30,['Certificado de origen legalizado','Certificado de calidad GASC','Certificado de no radiactividad']],
 ['Arabia Saudita',24,45,['Certificado de origen legalizado','Certificado de calidad SFDA','Certificado halal (subproductos)']]];
function initMap(){if(mapOk)return;mapOk=true;const m=L.map('map',{worldCopyJump:true}).setView([15,10],2);
 L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',{attribution:'© OpenStreetMap © CARTO'}).addTo(m);
 L.circleMarker([-34.6,-58.4],{radius:8,color:'#E8C77A',fillOpacity:1}).addTo(m).bindTooltip('Argentina (origen)');
 C.forEach(c=>{L.polyline([[-33,-60.6],[c[1],c[2]]],{color:'#D2A23A',weight:1,opacity:.4,dashArray:'4 6'}).addTo(m);
  L.circleMarker([c[1],c[2]],{radius:7,color:'#D2A23A',fillColor:'#D2A23A',fillOpacity:.8}).addTo(m).bindTooltip(c[0]).on('click',()=>{
   $('#docs').innerHTML=`<h3>${c[0]}</h3><p class="mut">Documentación base para toda exportación de granos:</p><ul>${BASE.map(d=>`<li>${d}</li>`).join('')}</ul><p class="mut">Requisitos específicos del destino:</p><ul>${c[3].map(d=>`<li>${d}</li>`).join('')}</ul><p class="mut">Información orientativa. Verificar con SENASA y el despachante antes de cada operación.</p>`})});
 setTimeout(()=>m.invalidateSize(),100)}
// Noticias (demostración: conectar a un feed RSS o API en producción)
const N={ar:[['08 dic','Avanza la siembra de soja en la zona núcleo con buena humedad','Bolsa de Comercio de Rosario'],['05 dic','La cosecha de trigo supera las proyecciones iniciales','Bolsa de Cereales de Buenos Aires'],['03 dic','Récord de embarques de harina de soja desde el Gran Rosario','Puertos del Up River']],
 mu:[['08 dic','El USDA ajusta su estimación de stocks mundiales de maíz','USDA – WASDE'],['04 dic','China amplía compras de soja sudamericana','Mercado internacional'],['02 dic','La UE posterga controles del reglamento EUDR','Comisión Europea']]};
function news(k){$('#nl').innerHTML=N[k].map(n=>`<div class="card"><div class="mut">${n[0]}</div><div><h3 style="font-size:1.1rem">${n[1]}</h3><div class="mut">${n[2]}</div></div></div>`).join('')}
document.querySelector('.tabs').onclick=e=>{const k=e.target.dataset.n;if(!k)return;document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b==e.target));news(k)};news('ar');
// Contacto por mail
$('#cf').onsubmit=e=>{e.preventDefault();location.href=`mailto:contacto@pampagrainconsulting.com.ar?subject=${encodeURIComponent($('#cs').selectedOptions[0].text+' – '+U.n)}&body=${encodeURIComponent($('#cm').value)}`};
let s=null;try{s=sessionStorage.getItem('pg')}catch(_){}if(s&&USERS[s])start(s);
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
