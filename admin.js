(()=>{
const P=document.getElementById("panel"),q=s=>P.querySelector(s);
const K={sess:"chilco_sess",fail:"chilco_fail",pub:"chilco_pub",ped:"chilco_pedidos"};
const jget=(st,k,d)=>{try{const v=JSON.parse(st.getItem(k));return v==null?d:v}catch(e){return d}};
let ped=jget(localStorage,K.ped,[]),me=null,sec="resumen",pf="",pq="",od=null,dl=null,lastMap=null;
const savePed=()=>{try{localStorage.setItem(K.ped,JSON.stringify(ped))}catch(e){alert("No hay espacio para guardar pedidos. Exportá el CSV y vaciá los entregados.")}};
const T=()=>S.cfg.tienda,users=()=>S.cfg.auth.users,dirty=()=>S.v>Number(localStorage.getItem(K.pub)||0);
const NAV=[["resumen","Resumen","e"],["pedidos","Pedidos","e"],["productos","Productos","e"],["obras","Obras y colecciones","e"],["envios","Envíos","e"],["promos","Promociones","e"],["contenido","Contenido y contacto","a"],["usuarios","Usuarios","a"],["publicar","Publicar","e"]];
const ROL={admin:"Administrador",editor:"Editor"};
const EST=[["pendiente","Pendiente"],["pagado","Pagado"],["enviado","Enviado"],["entregado","Entregado"],["cancelado","Cancelado"]];
const CATS=["Lámina","Obra enmarcada","Remera"];

const st=document.createElement("style");st.textContent=`
#panel{font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#1c1915;background:#fff;min-height:100vh}
#panel *{box-sizing:border-box}#panel img{mix-blend-mode:normal}
#panel input,#panel select,#panel textarea{font:inherit;color:inherit;background:#fff;border:1px solid #cdc7bb;border-radius:6px;padding:7px 9px;width:100%}
#panel input[type=checkbox]{width:auto;accent-color:#1c1915}#panel textarea{resize:vertical}
#panel label{display:grid;gap:3px;font-size:13px;color:#5b5346}
#panel h1,#panel h2{font:700 44px/1 "Amatic SC",cursive;margin:0}#panel h3{font:700 30px/1 "Amatic SC",cursive;margin:18px 0 8px}
#panel a{color:inherit}
.a-wrap{display:grid;grid-template-columns:232px 1fr;min-height:100vh}
.a-side{border-right:1px solid #e4dfd3;padding:18px 12px;display:flex;flex-direction:column;gap:8px;position:sticky;top:0;height:100vh}
.a-brand{font:700 40px/1 "Amatic SC",cursive;padding:0 10px 8px}.a-brand small{display:block;font:12px system-ui;color:#8a8170;letter-spacing:.06em}
.a-side nav{display:flex;flex-direction:column;gap:2px}
.a-side nav button{all:unset;box-sizing:border-box;cursor:pointer;padding:9px 12px;border-radius:8px;display:flex;justify-content:space-between;gap:8px}
.a-side nav button:hover{background:#f3efe4}.a-side nav button.on{background:#1c1915;color:#fff}
.a-side nav button:focus-visible,#panel .ab:focus-visible{outline:3px solid #a497cf;outline-offset:2px}
.a-n{background:#e48c88;color:#1c1915;border-radius:99px;padding:0 7px;font-size:12px;line-height:20px}
.a-user{margin-top:auto;font-size:13px;color:#5b5346;padding:8px 10px}
.a-main{padding:0 28px 80px;min-width:0}
.a-bar{position:sticky;top:0;background:#fff;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:14px 0;border-bottom:1px solid #e4dfd3;z-index:5;min-height:64px}
.a-bar h2{font-size:40px}
.a-pill{font-size:13px;padding:4px 10px;border-radius:99px;background:#f3efe4}.a-pill.warn{background:#efbd57}
.ab{border:1px solid #1c1915;background:#fff;color:#1c1915;border-radius:8px;padding:8px 14px;font:inherit;cursor:pointer;display:inline-block;text-decoration:none}
.ab:hover{background:#f3efe4}.ab.solid{background:#1c1915;color:#fff}.ab.solid:hover{background:#3a342b}
.ab.sm{padding:3px 9px;font-size:13px}.ab.danger{color:#b3261e;border-color:#b3261e}
.a-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin:18px 0}
.a-card{border:1px solid #e4dfd3;border-radius:12px;padding:14px}.a-card b{font:700 40px/1 "Amatic SC",cursive;display:block}.a-card span{color:#5b5346;font-size:13px}
.a-box{border:1px solid #e4dfd3;border-radius:12px;padding:14px 16px;margin:14px 0}
.a-tools{display:flex;gap:10px;flex-wrap:wrap;align-items:end;margin:16px 0}.a-tools label{flex:1;min-width:160px}
.a-tbl{width:100%;border-collapse:collapse}.a-tbl th,.a-tbl td{padding:8px 6px;border-bottom:1px solid #eee;text-align:left;vertical-align:middle}
.a-tbl th{font-size:12px;color:#8a8170;font-weight:600}.a-tbl input{min-width:78px}.a-scroll{overflow-x:auto}
.a-th{width:48px;height:48px;object-fit:cover;border-radius:6px;background:#f3efe4;display:block}
.a-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;align-items:end}
.a-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;align-items:end;padding:12px 0;border-bottom:1px solid #eee}
.a-muted{color:#5b5346;font-size:13px}.a-err{color:#b3261e;min-height:1.2em;margin:0}
.a-col{border:1px solid #e4dfd3;border-radius:12px;padding:14px;margin:14px 0}
.a-col-h{display:grid;grid-template-columns:96px 1fr auto;gap:12px;align-items:start}
.a-cover{width:96px;height:96px;object-fit:cover;border-radius:8px;background:#f3efe4}
.a-obras{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px;margin-top:14px}
.a-obra{border:1px solid #eee;border-radius:10px;padding:8px;display:grid;gap:6px}.a-obra img{width:100%;aspect-ratio:4/3;object-fit:contain;background:#fff;border-radius:6px}
.a-act{display:flex;gap:4px;flex-wrap:wrap}
.a-thumbs{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0}.a-thumbs div{position:relative}.a-thumbs img{width:72px;height:72px;object-fit:cover;border-radius:6px;border:1px solid #ddd}
.a-thumbs button{position:absolute;top:-6px;right:-6px;border:0;background:#1c1915;color:#fff;border-radius:50%;width:20px;height:20px;cursor:pointer;line-height:1}
.a-dh{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px}
#a-dc{padding:20px}
#panel dialog{border:1px solid #bbb;border-radius:14px;padding:0;max-width:min(94vw,820px);width:100%;max-height:92vh;overflow:auto}
#panel dialog::backdrop{background:rgba(20,16,10,.55)}
.a-auth{min-height:100vh;display:grid;place-items:center;padding:20px}
.a-auth form{width:min(390px,100%);display:grid;gap:12px}.a-logo{font:700 60px/1 "Amatic SC",cursive}
.a-meter{height:8px;background:#eee;border-radius:99px;overflow:hidden}.a-meter i{display:block;height:100%;background:#1c1915}
.a-ok{color:#2c6b34}.a-no{color:#8a8170}
#a-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#1c1915;color:#fff;padding:10px 16px;border-radius:8px;opacity:0;pointer-events:none;transition:opacity .2s;z-index:99;max-width:90vw}#a-toast.show{opacity:1}
@media (max-width:820px){.a-wrap{grid-template-columns:1fr}.a-side{position:static;height:auto}.a-side nav{flex-direction:row;overflow-x:auto}.a-user{margin:0}.a-main{padding:0 16px 80px}.a-col-h{grid-template-columns:72px 1fr}.a-col-h .a-act{grid-column:1/-1}.a-cover{width:72px;height:72px}}
`;document.head.append(st);

function toast(m){let t=document.getElementById("a-toast");if(!t){t=document.createElement("div");t.id="a-toast";t.setAttribute("role","status");document.body.append(t)}t.textContent=m;t.className="show";clearTimeout(t._h);t._h=setTimeout(()=>t.className="",3200)}
const shrink=file=>new Promise((ok,no)=>{const r=new FileReader();r.onerror=no;r.onload=()=>{const im=new Image();im.onerror=no;im.onload=()=>{const k=Math.min(1,1100/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',.78))};im.src=r.result};r.readAsDataURL(file)});
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),unb=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const newSalt=()=>b64(crypto.getRandomValues(new Uint8Array(16)));
async function hashPw(pw,salt){const k=await crypto.subtle.importKey("raw",new TextEncoder().encode(pw),"PBKDF2",false,["deriveBits"]);return b64(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:unb(salt),iterations:150000},k,256))}
const getSess=()=>{const s=jget(sessionStorage,K.sess,null);return s&&s.exp>Date.now()?s:null};
function login(x){me={u:x.u,rol:x.rol};sessionStorage.setItem(K.sess,JSON.stringify({u:x.u,rol:x.rol,exp:Date.now()+4*36e5}));sec="resumen";shell()}
function logout(){sessionStorage.removeItem(K.sess);me=null;viewAuth()}
const dl_=(name,blob)=>{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
const can=s=>{const n=NAV.find(x=>x[0]===s);return n&&(n[2]==="e"||me.rol==="admin")};

function viewAuth(){const first=!users().length;
 P.innerHTML=`<div class="a-auth"><form id="a-form"><div class="a-logo">.CHILCO.</div><h1>${first?"Crear administrador":"Ingresar al panel"}</h1><p class="a-muted">${first?"Es el primer acceso: creá el usuario administrador y después publicá el archivo datos.json (sección Publicar) para que valga en todos tus dispositivos.":"Acceso para quienes administran la tienda."}</p><label>Usuario<input name="u" autocomplete="username" required></label><label>Contraseña<input name="p" type="password" autocomplete="${first?"new-password":"current-password"}" required></label>${first?'<label>Repetir contraseña<input name="p2" type="password" autocomplete="new-password" required></label>':""}<p class="a-err" id="a-err" role="alert"></p><button class="ab solid" type="submit">${first?"Crear y entrar":"Entrar"}</button><a href="#inicio">← Volver al sitio</a></form></div>`;
 q("#a-form").onsubmit=async e=>{e.preventDefault();const f=e.target,u=f.u.value.trim().toLowerCase(),p=f.p.value,err=q("#a-err");
  if(!window.crypto||!crypto.subtle){err.textContent="Este navegador necesita una conexión segura (https) para usar contraseñas.";return}
  if(first){if(p.length<8){err.textContent="Usá al menos 8 caracteres.";return}if(p!==f.p2.value){err.textContent="Las contraseñas no coinciden.";return}
   const salt=newSalt();users().push({id:uid(),u,salt,hash:await hashPw(p,salt),rol:"admin"});save();login({u,rol:"admin"});toast("Administrador creado. Publicá datos.json para que valga en todos lados.");return}
  const fl=jget(localStorage,K.fail,{n:0,until:0});if(fl.until>Date.now()){err.textContent="Demasiados intentos. Esperá "+Math.ceil((fl.until-Date.now())/1000)+" segundos.";return}
  const x=users().find(z=>z.u===u),ok=x&&(await hashPw(p,x.salt))===x.hash;
  if(!ok){fl.n++;if(fl.n>=5){fl.until=Date.now()+60000;fl.n=0}localStorage.setItem(K.fail,JSON.stringify(fl));err.textContent="Usuario o contraseña incorrectos.";return}
  localStorage.removeItem(K.fail);login(x)}}

const pendN=()=>ped.filter(o=>o.estado==="pendiente").length;
const lowP=()=>S.items.filter(p=>p.tipo==="producto"&&p.stock!==undefined&&p.stock!==""&&p.stock!==null&&Number(p.stock)<=3);
function shell(){P.innerHTML=`<div class="a-wrap"><aside class="a-side"><div class="a-brand">.CHILCO.<small>Panel de administración</small></div><nav aria-label="Secciones"></nav><div class="a-user"></div></aside><section class="a-main"><div class="a-bar" id="a-bar"></div><div id="a-body"></div></section></div><dialog id="a-dlg"><div id="a-dc"></div></dialog>`;navUI();bar();body()}
function navUI(){const nv=q(".a-side nav");if(!nv)return;nv.innerHTML=NAV.filter(n=>can(n[0])).map(n=>{const c=n[0]==="pedidos"?pendN():n[0]==="productos"?lowP().length:0;return `<button data-sec="${n[0]}" class="${n[0]===sec?"on":""}">${n[1]}${c?`<span class="a-n">${c}</span>`:""}</button>`}).join("");
 q(".a-user").innerHTML=`${esc(me.u)} · ${ROL[me.rol]}<br><button class="ab sm" data-a="logout" style="margin:8px 6px 0 0">Salir</button><a class="ab sm" href="#inicio">Ver sitio</a>`}
function bar(){const b=q("#a-bar");if(!b)return;const n=NAV.find(x=>x[0]===sec);b.innerHTML=`<h2>${n?n[1]:""}</h2><div>${dirty()?`<span class="a-pill warn">Cambios sin publicar</span> <button class="ab sm solid" data-sec="publicar">Publicar</button>`:'<span class="a-pill">Todo publicado</span>'}</div>`}
function go(s){if(!can(s))return;sec=s;navUI();bar();body();scrollTo(0,0)}
function body(){q("#a-body").innerHTML=V[sec]()}
window.adminRefresh=()=>{if(me&&q("#a-bar")){bar();navUI()}};
window.adminOpen=()=>{if(typeof S==="undefined"||!S){setTimeout(window.adminOpen,120);return}me=getSess();me?shell():viewAuth()};
const commit=()=>{if(save())render()};
const redraw=()=>{body();if(dl&&q("#a-dlg").open)dl()};

const I=(l,k,v,t="text",x="")=>`<label>${l}<input type="${t}" ${t==="number"?'min="0" step="any"':""} value="${esc(v)}" data-c="${k}" ${x}></label>`;
const TA=(l,k,v,r=3)=>`<label>${l}<textarea rows="${r}" data-c="${k}">${esc(v)}</textarea></label>`;
const CK=(l,k,v,inv)=>`<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" ${v?"checked":""} data-c="${k}" ${inv?'data-inv="1"':""}>${l}</label>`;
const SL=(l,k,v,o)=>`<label>${l}<select data-c="${k}">${o.map(x=>{const[a,b]=Array.isArray(x)?x:[x,x];return `<option value="${esc(a)}" ${a===v?"selected":""}>${esc(b)}</option>`}).join("")}</select></label>`;
const money=n=>fmt(n);
const consume=o=>["pagado","enviado","entregado"].includes(o.estado);
const hasN=p=>p&&p.stock!==undefined&&p.stock!==""&&p.stock!==null;
function applyStock(o){if(consume(o)&&!o.stockOk){o.lineas.forEach(l=>{const p=S.items.find(i=>i.id===l.pid);if(hasN(p))p.stock=Math.max(0,Number(p.stock)-l.q)});o.stockOk=1;save()}else if(!consume(o)&&o.stockOk){o.lineas.forEach(l=>{const p=S.items.find(i=>i.id===l.pid);if(hasN(p))p.stock=Number(p.stock)+l.q});o.stockOk=0;save()}}

const V={};
V.resumen=()=>{const mes=new Date().toISOString().slice(0,7),vend=ped.filter(consume),vm=vend.filter(o=>o.fecha.startsWith(mes)).reduce((a,o)=>a+o.total,0),prods=S.items.filter(i=>i.tipo==="producto"),top={};
 vend.forEach(o=>o.lineas.forEach(l=>top[l.t]=(top[l.t]||0)+l.q));const tp=Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,3),low=lowP();
 const tareas=[["Cargá el WhatsApp o el correo de contacto",!!(T().whatsapp||T().email),"contenido"],["Borrá los productos de ejemplo y cargá los reales",!S.items.some(i=>i.ejemplo)&&prods.length>0,"productos"],["Ajustá los medios de envío y sus costos",S.cfg.envios.length>0&&!S.cfg.envios.some(e=>e.id==="e2"&&e.precio===5000&&e.nota.startsWith("El costo final")),"envios"],["Armá una promoción de bienvenida o de envío gratis",S.cfg.promos.length>0,"promos"],["Escribí el texto «Sobre Chilco» con tu historia",T().sobre!==""&&T().sobre.indexOf("El chilco es la fucsia")!==0,"contenido"],["Publicá los cambios en el sitio",!dirty(),"publicar"]];
 return `<div class="a-cards"><div class="a-card"><b>${money(vm)}</b><span>Vendido este mes</span></div><div class="a-card"><b>${pendN()}</b><span>Pedidos pendientes</span></div><div class="a-card"><b>${prods.filter(p=>!p.oculto).length}</b><span>Productos publicados</span></div><div class="a-card"><b>${low.length}</b><span>Con stock bajo (3 o menos)</span></div></div>
 <div class="a-box"><h3 style="margin-top:0">Para dejar la tienda lista</h3>${tareas.map(t=>`<div style="padding:5px 0">${t[1]?'<span class="a-ok">✓</span>':'<span class="a-no">○</span>'} ${t[1]?`<s class="a-no">${t[0]}</s>`:`<a href="#" data-a="go" data-i="${t[2]}">${t[0]}</a>`}</div>`).join("")}</div>
 ${low.length?`<div class="a-box"><h3 style="margin-top:0">Stock bajo</h3>${low.map(p=>`<div>${esc(p.titulo)}: <b>${p.stock}</b> <a href="#" data-a="editprod" data-i="${p.id}">Editar</a></div>`).join("")}</div>`:""}
 ${tp.length?`<div class="a-box"><h3 style="margin-top:0">Lo más pedido</h3>${tp.map(x=>`<div>${esc(x[0])} · ${x[1]} u.</div>`).join("")}</div>`:`<p class="a-muted">Cuando registres pedidos pagados vas a ver acá lo más vendido y lo vendido en el mes.</p>`}`};

V.pedidos=()=>{const L=ped.filter(o=>(!pf||o.estado===pf)&&(!pq||(o.cliente+" "+o.contacto).toLowerCase().includes(pq.toLowerCase())));
 return `<p class="a-muted">Los pedidos llegan por WhatsApp o correo: registralos acá para llevar el control. Al marcar un pedido como pagado, el stock se descuenta solo. Se guardan solo en este navegador y no se publican en el sitio.</p>
 <div class="a-tools"><label>Buscar cliente<input data-v="pq" value="${esc(pq)}" placeholder="Nombre o contacto"></label><label>Estado<select data-v="pf"><option value="">Todos</option>${EST.map(e=>`<option value="${e[0]}" ${pf===e[0]?"selected":""}>${e[1]}</option>`).join("")}</select></label><button class="ab solid" data-a="newped">Nuevo pedido</button><button class="ab" data-a="csv">Exportar CSV</button></div>
 ${L.length?`<div class="a-scroll"><table class="a-tbl"><thead><tr><th>Fecha</th><th>Cliente</th><th>Detalle</th><th>Total</th><th>Estado</th><th></th></tr></thead><tbody>${L.map(o=>`<tr><td>${new Date(o.fecha).toLocaleDateString("es-AR")}</td><td><b>${esc(o.cliente)}</b><br><small>${esc(o.contacto)}</small></td><td><small>${o.lineas.map(l=>esc(l.t)+" × "+l.q).join("<br>")}</small></td><td>${money(o.total)}</td><td><select data-pe="${o.id}">${EST.map(e=>`<option value="${e[0]}" ${o.estado===e[0]?"selected":""}>${e[1]}</option>`).join("")}</select></td><td class="a-act"><button class="ab sm" data-a="editped" data-i="${o.id}">Editar</button><button class="ab sm danger" data-a="delped" data-i="${o.id}">Borrar</button></td></tr>`).join("")}</tbody></table></div>`:`<p>No hay pedidos${ped.length?" con ese filtro":" registrados todavía. Tocá «Nuevo pedido» para cargar el primero"}.</p>`}`};

V.productos=()=>{const L=S.items.filter(i=>i.tipo==="producto"&&(!pq||i.titulo.toLowerCase().includes(pq.toLowerCase())));
 return `<div class="a-tools"><label>Buscar producto<input data-v="pq" value="${esc(pq)}" placeholder="Nombre del producto"></label><button class="ab solid" data-a="newprod">Nuevo producto</button></div>
 ${L.length?`<div class="a-scroll"><table class="a-tbl"><thead><tr><th></th><th>Producto</th><th>Precio</th><th>Oferta</th><th>Stock</th><th>Publicado</th><th></th></tr></thead><tbody>${L.map(p=>`<tr><td>${p.img?`<img class="a-th" src="${p.img}" alt="">`:'<div class="a-th"></div>'}</td><td><b>${esc(p.titulo)}</b><br><small>${esc(p.categoria||"")}${p.ejemplo?" · ejemplo":""}${(p.obras||[]).length?" · "+p.obras.length+" obras":""}</small></td><td>${I("","items|"+p.id+"|precio",p.precio,"number")}</td><td>${I("","items|"+p.id+"|oferta",p.oferta,"number")}</td><td>${I("","items|"+p.id+"|stock",p.stock,"number")}</td><td>${CK("","items|"+p.id+"|oculto",p.oculto,1)}</td><td class="a-act"><button class="ab sm" data-a="editprod" data-i="${p.id}">Editar</button><button class="ab sm" data-a="dupprod" data-i="${p.id}">Duplicar</button><button class="ab sm danger" data-a="delitem" data-i="${p.id}">Borrar</button></td></tr>`).join("")}</tbody></table></div>`:`<p>Todavía no hay productos. Tocá «Nuevo producto» para crear el primero.</p>`}`};

V.obras=()=>`<p class="a-muted">Las colecciones aparecen en la portada del sitio, con la imagen a la izquierda y la descripción a la derecha. Cada obra se abre con su descripción.</p><div class="a-tools"><button class="ab solid" data-a="newcol">Nueva colección</button></div>
 ${S.cols.map((c,ci)=>{const os=S.items.filter(i=>i.tipo==="obra"&&i.col===c.id);return `<div class="a-col"><div class="a-col-h">${c.img?`<img class="a-cover" src="${c.img}" alt="">`:'<div class="a-cover"></div>'}<div class="a-grid">${I("Nombre","cols|"+c.id+"|titulo",c.titulo)}${TA("Descripción","cols|"+c.id+"|desc",c.desc,2)}<label>Cambiar portada<input type="file" accept="image/*" data-f="cover|${c.id}"></label></div><div class="a-act"><button class="ab sm" data-a="mvcol" data-i="${ci}" data-j="-1" aria-label="Subir">↑</button><button class="ab sm" data-a="mvcol" data-i="${ci}" data-j="1" aria-label="Bajar">↓</button><button class="ab sm danger" data-a="delcol" data-i="${c.id}">Borrar</button></div></div>
 <div class="a-obras">${os.map(o=>`<div class="a-obra"><img src="${o.img}" alt="">${I("Título","items|"+o.id+"|titulo",o.titulo)}${TA("Descripción","items|"+o.id+"|desc",o.desc,2)}${SL("Colección","items|"+o.id+"|col",o.col,S.cols.map(x=>[x.id,x.titulo]))}<label>Cambiar imagen<input type="file" accept="image/*" data-f="obimg|${o.id}"></label><div class="a-act"><button class="ab sm" data-a="mvob" data-i="${o.id}" data-j="-1" aria-label="Subir">↑</button><button class="ab sm" data-a="mvob" data-i="${o.id}" data-j="1" aria-label="Bajar">↓</button><button class="ab sm danger" data-a="delitem" data-i="${o.id}">Borrar</button></div></div>`).join("")}</div>
 <label style="margin-top:12px">Subir obras a esta colección (podés elegir varias)<input type="file" accept="image/*" multiple data-f="newobras|${c.id}"></label></div>`}).join("")||"<p>Creá tu primera colección para empezar a mostrar obras.</p>"}`;

V.envios=()=>`<p class="a-muted">Estos medios aparecen al finalizar el pedido. «Gratis desde» activa el envío sin costo cuando la compra supera ese monto (0 = nunca).</p>${S.cfg.envios.map(e=>`<div class="a-row">${I("Nombre","envios|"+e.id+"|nombre",e.nombre)}${I("Costo","envios|"+e.id+"|precio",e.precio,"number")}${I("Gratis desde","envios|"+e.id+"|gratis",e.gratis,"number")}${I("Aclaración","envios|"+e.id+"|nota",e.nota)}${CK("Pide dirección","envios|"+e.id+"|dom",e.dom)}<button class="ab sm danger" data-a="delenv" data-i="${e.id}">Borrar</button></div>`).join("")||"<p>No hay medios de envío. Agregá al menos uno.</p>"}<p><button class="ab solid" data-a="addenv">Agregar medio de envío</button></p>`;

V.promos=()=>`<p class="a-muted">Las automáticas se aplican solas y se anuncian arriba de la tienda. Las que tienen código las ingresa quien compra. Se aplica la mejor promoción disponible.</p>${S.cfg.promos.map(x=>`<div class="a-row">${I("Nombre","promos|"+x.id+"|nombre",x.nombre)}${I("Código","promos|"+x.id+"|codigo",x.codigo)}${SL("Tipo","promos|"+x.id+"|tipo",x.tipo,[["pct","Porcentaje"],["fijo","Monto fijo"]])}${I("Valor","promos|"+x.id+"|valor",x.valor,"number")}${I("Compra mínima","promos|"+x.id+"|minimo",x.minimo,"number")}${CK("Automática","promos|"+x.id+"|auto",x.auto)}${CK("Activa","promos|"+x.id+"|activa",x.activa)}<button class="ab sm danger" data-a="delpro" data-i="${x.id}">Borrar</button></div>`).join("")||"<p>Todavía no hay promociones. Una buena primera: 10% de descuento con un código para tus seguidores.</p>"}<p><button class="ab solid" data-a="addpro">Agregar promoción</button></p>`;

const TI=(l,k,v,x="")=>`<label>${l}<input value="${esc(v)}" data-t="${k}" ${x}></label>`;
V.contenido=()=>{const t=T();return `<div class="a-box"><h3 style="margin-top:0">Contacto</h3><div class="a-grid">${TI("WhatsApp (con código de país, solo números)","whatsapp",t.whatsapp,'placeholder="5492990000000" inputmode="numeric"')}${TI("Correo","email",t.email,'type="email"')}${TI("Instagram","instagram",t.instagram,'placeholder="@chilco"')}${TI("Símbolo de moneda","moneda",t.moneda)}</div><p class="a-muted">Los pedidos del carrito salen por WhatsApp si lo cargás; si no, por correo.</p></div>
 <div class="a-box"><h3 style="margin-top:0">Mensaje destacado</h3>${TI("Barra superior del sitio (vacía = oculta)","aviso",t.aviso,'placeholder="Envío gratis desde $60.000"')}</div>
 <div class="a-box"><h3 style="margin-top:0">Texto «Chilco»</h3><label>Sobre la artista<textarea rows="5" data-t="sobre">${esc(t.sobre)}</textarea></label></div>
 <div class="a-box"><h3 style="margin-top:0">Cómo se ve en Google</h3>${TI("Nombre del sitio","nombre",t.nombre)}<label>Descripción (hasta 160 caracteres)<textarea rows="3" maxlength="160" data-t="descripcion">${esc(t.descripcion)}</textarea></label><div class="a-box" style="background:#fafaf7"><div style="color:#1a0dab;font-size:18px">${esc(t.nombre||"Chilco")} · Ilustración de la Patagonia</div><div class="a-muted">${esc(t.descripcion)}</div></div></div>`};

V.usuarios=()=>`<p class="a-muted">Administrador: puede todo. Editor: carga productos, obras, pedidos, envíos y promociones, pero no cambia contenido, usuarios ni accesos.</p><div class="a-scroll"><table class="a-tbl"><thead><tr><th>Usuario</th><th>Rol</th><th></th></tr></thead><tbody>${users().map(u=>`<tr><td><b>${esc(u.u)}</b>${u.u===me.u?" (vos)":""}</td><td>${ROL[u.rol]}</td><td class="a-act"><button class="ab sm" data-a="pwuser" data-i="${u.id}">Cambiar contraseña</button>${u.u===me.u?"":`<button class="ab sm danger" data-a="deluser" data-i="${u.id}">Quitar</button>`}</td></tr>`).join("")}</tbody></table></div>
 <div class="a-box"><h3 style="margin-top:0">Agregar usuario</h3><form id="a-nu" class="a-grid"><label>Usuario<input name="u" required autocomplete="off"></label><label>Contraseña (8 o más)<input name="p" type="password" required minlength="8" autocomplete="new-password"></label><label>Rol<select name="r"><option value="editor">Editor</option><option value="admin">Administrador</option></select></label><button class="ab solid" type="submit">Agregar</button></form></div>
 <div class="a-box"><b>Sobre la seguridad</b><p class="a-muted">Este sitio es estático: el usuario y la contraseña protegen el panel como una puerta, pero no reemplazan un servidor. Las contraseñas se guardan cifradas (PBKDF2), aunque el archivo datos.json es público. Lo que realmente protege tu sitio es quién puede subir archivos al hosting o a GitHub: usá contraseñas largas y verificación en dos pasos ahí.</p></div>`;

V.publicar=()=>{const sz=new Blob([JSON.stringify(S)+JSON.stringify(ped)]).size,pc=Math.min(100,Math.round(sz/50000));
 return `<div class="a-box"><b>${dirty()?"Tenés cambios sin publicar.":"Todo lo que ves está publicado."}</b><p class="a-muted">Tus cambios viven en este navegador hasta que subas los archivos al hosting. Seguí estos pasos:</p><ol><li><button class="ab solid" data-a="pack">Descargar paquete (zip)</button></li><li>Descomprimilo y subí <code>datos.json</code> y la carpeta <code>img</code> a tu hosting o repositorio de GitHub (reemplazan a los anteriores).</li><li><button class="ab" data-a="markpub">Ya lo subí</button> para quitar el aviso de cambios sin publicar.</li></ol></div>
 <div class="a-box"><b>Espacio de este navegador</b><div class="a-meter" style="margin:8px 0"><i style="width:${pc}%"></i></div><p class="a-muted">Usás ${(sz/1e6).toFixed(2)} MB de unos 5 MB. ${pc>70?"Estás cerca del límite: ":""}Después de subir el paquete, liberá espacio:</p><button class="ab" data-a="free">Liberar espacio (ya subí las imágenes)</button></div>
 <div class="a-box"><b>Copias de seguridad</b><p class="a-muted">Incluye todo, también los pedidos. Guardala en tu computadora o en la nube.</p><button class="ab" data-a="backup">Descargar copia de seguridad</button> <label style="margin-top:10px">Restaurar una copia<input type="file" accept=".json" data-r="1"></label></div>
 <div class="a-box"><b>Volver a lo publicado</b><p class="a-muted">Descarta los cambios de este navegador y vuelve a la versión del hosting.</p><button class="ab danger" data-a="discard">Descartar cambios locales</button></div>`};

const needZip=()=>window.JSZip?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";s.onload=ok;s.onerror=()=>no();document.head.append(s)});
async function pack(){try{await needZip()}catch(e){toast("Necesitás conexión para armar el zip.");return}
 toast("Armando el paquete…");const z=new JSZip(),map=new Map(),paths=new Set(),clone=JSON.parse(JSON.stringify(S));
 const sha=async s=>[...new Uint8Array(await crypto.subtle.digest("SHA-1",new TextEncoder().encode(s)))].map(x=>x.toString(16).padStart(2,"0")).join("").slice(0,12);
 const walk=async o=>{if(Array.isArray(o)){for(let i=0;i<o.length;i++)o[i]=await walk(o[i]);return o}if(o&&typeof o==="object"){for(const k in o)o[k]=await walk(o[k]);return o}
  if(typeof o==="string"){if(o.startsWith("data:image")){if(!map.has(o))map.set(o,"img/"+await sha(o)+".jpg");return map.get(o)}if(o.startsWith("img/"))paths.add(o)}return o};
 await walk(clone);for(const[v,p]of map)z.file(p,v.split(",")[1],{base64:true});
 let miss=0;for(const p of paths){try{const r=await fetch(p);if(!r.ok)throw 0;z.file(p,await r.blob())}catch(e){miss++}}
 z.file("datos.json",JSON.stringify(clone));dl_("chilco-publicar.zip",await z.generateAsync({type:"blob"}));lastMap=map;
 toast(miss?"Paquete listo. "+miss+" imágenes ya publicadas no se incluyeron: no hace falta resubirlas.":"Paquete descargado.")}
function csv(){const r=[["fecha","cliente","contacto","estado","total","detalle"],...ped.map(o=>[o.fecha.slice(0,10),o.cliente,o.contacto,o.estado,o.total,o.lineas.map(l=>l.t+" x"+l.q).join(" | ")])];dl_("pedidos.csv",new Blob(["﻿"+r.map(x=>x.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(",")).join("\n")],{type:"text/csv"}))}

function openDlg(fn){dl=fn;fn();q("#a-dlg").showModal()}
function drawProd(id){const p=S.items.find(i=>i.id===id);if(!p)return;const k="items|"+id+"|";
 q("#a-dc").innerHTML=`<div class="a-dh"><h2>${esc(p.titulo)}</h2><button class="ab" data-a="close">Listo</button></div><div class="a-grid">${I("Título",k+"titulo",p.titulo)}${SL("Categoría",k+"categoria",p.categoria||"",["",...CATS])}${I("Descripción corta",k+"desc",p.desc)}${I("Precio",k+"precio",p.precio,"number")}${I("Precio de oferta",k+"oferta",p.oferta,"number")}${I("Stock (vacío = sin límite)",k+"stock",p.stock,"number")}${I("Colores (Negro, Blanco, Verde agua:#8fd3c0)",k+"colores",p.colores)}${I("Talles (S, M, L, XL)",k+"talles",p.talles)}</div><div style="margin:10px 0">${TA("Descripción detallada (se ve al abrir el producto)",k+"detalle",p.detalle,4)}</div>${CK("Ocultar en la tienda (borrador)",k+"oculto",p.oculto)}
 <h3>Imagen principal y fotos</h3><div class="a-thumbs">${p.img?`<div><img src="${p.img}" alt="Principal"></div>`:""}${(p.imgs||[]).map((s,i)=>`<div><img src="${s}" alt=""><button data-a="rmimg" data-i="${id}" data-j="${i}" aria-label="Quitar foto">×</button></div>`).join("")}</div><div class="a-grid"><label>Imagen principal<input type="file" accept="image/*" data-f="main|${id}"></label><label>Fotos extra (varias)<input type="file" accept="image/*" multiple data-f="extra|${id}"></label></div>
 <h3>Obras y mockups de esta publicación</h3><p class="a-muted">Cada obra tiene sus propios mockups (el primero es la portada). Quien compra elige una obra y mira su carrete.</p>${(p.obras||[]).map(o=>`<div class="a-box"><div class="a-grid">${I("Obra","ob|"+id+"."+o.id+"|titulo",o.titulo)}<label>Sumar mockups<input type="file" accept="image/*" multiple data-f="mk|${id}|${o.id}"></label></div><div class="a-thumbs">${(o.imgs||[]).map((s,i)=>`<div><img src="${s}" alt=""><button data-a="rmmk" data-i="${id}.${o.id}" data-j="${i}" aria-label="Quitar mockup">×</button></div>`).join("")}</div><button class="ab sm danger" data-a="delob" data-i="${id}.${o.id}">Quitar obra</button></div>`).join("")}
 <form id="a-no" data-p="${id}" class="a-grid"><label>Nueva obra<input name="t" placeholder="Nombre" required></label><label>Mockups<input name="f" type="file" accept="image/*" multiple required></label><button class="ab solid" type="submit">Agregar obra</button></form>`}
function drawPed(){const o=od,sub=o.lineas.reduce((a,l)=>a+l.precio*l.q,0);o.total=Math.max(0,sub+Number(o.envio||0)-Number(o.desc||0));
 const prods=S.items.filter(i=>i.tipo==="producto"),D=(l,k,t="text")=>`<label>${l}<input type="${t}" value="${esc(o[k])}" data-d="${k}" ${t==="number"?'min="0"':""}></label>`;
 q("#a-dc").innerHTML=`<div class="a-dh"><h2>Pedido</h2><button class="ab" data-a="close">Cerrar</button></div><div class="a-grid">${D("Cliente","cliente")}${D("WhatsApp o correo","contacto")}${D("Dirección","dir")}${D("Envío ($)","envio","number")}${D("Descuento ($)","desc","number")}<label>Estado<select data-d="estado">${EST.map(e=>`<option value="${e[0]}" ${o.estado===e[0]?"selected":""}>${e[1]}</option>`).join("")}</select></label></div>
 <h3>Productos</h3>${o.lineas.map((l,i)=>`<div style="display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px solid #eee"><span>${esc(l.t)} × ${l.q}</span><span>${money(l.precio*l.q)} <button class="ab sm danger" data-a="rmline" data-i="${i}">×</button></span></div>`).join("")||'<p class="a-muted">Todavía no agregaste productos.</p>'}
 <div class="a-grid" style="margin-top:10px"><label>Producto<select id="a-lp">${prods.map(p=>`<option value="${p.id}">${esc(p.titulo)} · ${money(pr(p))}</option>`).join("")}</select></label><label>Detalle (obra, color, talle)<input id="a-ld"></label><label>Cantidad<input id="a-lq" type="number" min="1" value="1"></label><button class="ab" data-a="addline">Agregar</button></div>
 ${TAd(o)}<p style="font:700 34px/1 'Amatic SC',cursive;margin:14px 0">Total: ${money(o.total)}</p><button class="ab solid" data-a="saveped">Guardar pedido</button>`}
const TAd=o=>`<label style="margin-top:10px">Nota interna<textarea rows="2" data-d="nota">${esc(o.nota)}</textarea></label>`;

P.addEventListener("click",async e=>{const s=e.target.closest("[data-sec]");if(s){go(s.dataset.sec);return}
 const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,i=b.dataset.i,j=Number(b.dataset.j);if(b.tagName==="A")e.preventDefault();
 const prod=id=>S.items.find(x=>x.id===id),ob=id=>{const[p,o]=id.split(".");return prod(p).obras.find(x=>x.id===o)};
 switch(a){
 case"logout":logout();break;case"go":go(i);break;case"close":q("#a-dlg").close();dl=null;redraw();break;
 case"newprod":{const p={id:uid(),tipo:"producto",categoria:"Lámina",titulo:"Nuevo producto",precio:0,desc:"",img:"",oculto:1};S.items.push(p);save();render();body();openDlg(()=>drawProd(p.id));break}
 case"editprod":openDlg(()=>drawProd(i));break;
 case"dupprod":{const p=JSON.parse(JSON.stringify(prod(i)));p.id=uid();p.titulo+=" (copia)";p.oculto=1;delete p.ejemplo;(p.obras||[]).forEach(o=>o.id=uid());S.items.push(p);commit();body();toast("Duplicado como borrador.");break}
 case"delitem":if(confirm("¿Borrar este elemento? No se puede deshacer.")){S.items=S.items.filter(x=>x.id!==i);commit();body()}break;
 case"rmimg":{const p=prod(i);p.imgs.splice(j,1);commit();redraw();break}
 case"rmmk":{ob(i).imgs.splice(j,1);commit();redraw();break}
 case"delob":if(confirm("¿Quitar esta obra de la publicación?")){const[p,o]=i.split(".");prod(p).obras=prod(p).obras.filter(x=>x.id!==o);commit();redraw()}break;
 case"newcol":S.cols.push({id:uid(),titulo:"Nueva colección",desc:"",img:""});commit();body();break;
 case"delcol":if(confirm("¿Borrar la colección? Sus obras pasan a la primera colección.")){S.cols=S.cols.filter(c=>c.id!==i);commit();body()}break;
 case"mvcol":{const n=Number(i)+j;if(n>=0&&n<S.cols.length){[S.cols[i],S.cols[n]]=[S.cols[n],S.cols[i]];commit();body()}break}
 case"mvob":{const o=prod(i),ids=S.items.filter(x=>x.tipo==="obra"&&x.col===o.col),k=ids.indexOf(o),nb=ids[k+j];if(nb){const x=S.items.indexOf(o),y=S.items.indexOf(nb);[S.items[x],S.items[y]]=[S.items[y],S.items[x]];commit();body()}break}
 case"addenv":S.cfg.envios.push({id:uid(),nombre:"Nuevo envío",precio:0,gratis:0,dom:0,nota:""});commit();body();break;
 case"delenv":if(confirm("¿Borrar este medio de envío?")){S.cfg.envios=S.cfg.envios.filter(x=>x.id!==i);commit();body()}break;
 case"addpro":S.cfg.promos.push({id:uid(),nombre:"Nueva promoción",codigo:"",tipo:"pct",valor:10,minimo:0,auto:0,activa:1});commit();body();break;
 case"delpro":if(confirm("¿Borrar esta promoción?")){S.cfg.promos=S.cfg.promos.filter(x=>x.id!==i);commit();body()}break;
 case"deluser":if(confirm("¿Quitar este usuario?")){S.cfg.auth.users=users().filter(x=>x.id!==i);if(!users().some(x=>x.rol==="admin")){toast("Tiene que quedar al menos un administrador.");return}save();body()}break;
 case"pwuser":{const np=prompt("Nueva contraseña (8 o más caracteres):");if(np&&np.length>=8){const u=users().find(x=>x.id===i);u.salt=newSalt();u.hash=await hashPw(np,u.salt);save();toast("Contraseña actualizada.")}else if(np)toast("Usá al menos 8 caracteres.");break}
 case"newped":od={id:uid(),fecha:new Date().toISOString(),cliente:"",contacto:"",dir:"",lineas:[],envio:0,desc:0,total:0,estado:"pendiente",nota:""};openDlg(drawPed);break;
 case"editped":od=JSON.parse(JSON.stringify(ped.find(x=>x.id===i)));openDlg(drawPed);break;
 case"delped":if(confirm("¿Borrar este pedido?")){const o=ped.find(x=>x.id===i);o.estado="cancelado";applyStock(o);ped=ped.filter(x=>x.id!==i);savePed();render();body()}break;
 case"addline":{const p=prod(q("#a-lp").value),n=Math.max(1,Number(q("#a-lq").value)||1),d=q("#a-ld").value.trim();if(!p)break;od.lineas.push({pid:p.id,t:p.titulo+(d?" ("+d+")":""),q:n,precio:pr(p)});drawPed();break}
 case"rmline":od.lineas.splice(Number(i),1);drawPed();break;
 case"saveped":{if(!od.cliente.trim()){toast("Poné el nombre del cliente.");return}if(!od.lineas.length){toast("Agregá al menos un producto.");return}
  const k=ped.findIndex(x=>x.id===od.id);if(k>=0){od.stockOk=ped[k].stockOk;ped[k]=od}else ped.unshift(od);applyStock(od);savePed();q("#a-dlg").close();dl=null;render();body();toast("Pedido guardado.");break}
 case"csv":csv();break;case"pack":pack();break;
 case"markpub":localStorage.setItem(K.pub,S.v);bar();navUI();body();toast("Marcado como publicado.");break;
 case"free":{if(!lastMap){toast("Primero descargá el paquete en esta sesión.");return}if(!confirm("Hacelo solo si ya subiste datos.json y la carpeta img. ¿Continuar?"))return;const rep=o=>{if(Array.isArray(o))return o.map(rep);if(o&&typeof o==="object"){for(const k in o)o[k]=rep(o[k]);return o}return typeof o==="string"&&lastMap.has(o)?lastMap.get(o):o};rep(S);try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}body();toast("Espacio liberado.");break}
 case"backup":dl_("chilco-copia.json",new Blob([JSON.stringify({S,ped})],{type:"application/json"}));break;
 case"discard":if(confirm("Se pierden los cambios no publicados de este navegador. ¿Seguro?")){localStorage.removeItem(LS);location.reload()}break}});

P.addEventListener("change",async e=>{const t=e.target,d=t.dataset;
 if(d.v){if(d.v==="pq")pq=t.value;else pf=t.value;body();return}
 if(d.pe){const o=ped.find(x=>x.id===d.pe);o.estado=t.value;applyStock(o);savePed();render();body();return}
 if(d.d){od[d.d]=t.type==="number"?Number(t.value||0):t.value;if(["envio","desc","estado"].includes(d.d))drawPed();return}
 if(d.t){T()[d.t]=t.value.trim?t.value.trim():t.value;commit();if(d.t==="nombre"||d.t==="descripcion")body();return}
 if(d.r){try{const x=JSON.parse(await t.files[0].text());if(!x.S)throw 0;if(!confirm("Se reemplazan los datos de este navegador por la copia. ¿Seguir?"))return;S=norm(x.S);ped=x.ped||[];save();savePed();render();shell();toast("Copia restaurada.")}catch(er){toast("Ese archivo no es una copia válida.")}return}
 if(d.f){const fs=[...t.files];if(!fs.length)return;const[k,a,b]=d.f.split("|"),im=await Promise.all(fs.map(x=>shrink(x)));
  if(k==="main")S.items.find(x=>x.id===a).img=im[0];
  else if(k==="extra"){const p=S.items.find(x=>x.id===a);p.imgs=(p.imgs||[]).concat(im)}
  else if(k==="mk"){const o=S.items.find(x=>x.id===a).obras.find(x=>x.id===b);o.imgs=(o.imgs||[]).concat(im)}
  else if(k==="cover")S.cols.find(x=>x.id===a).img=im[0];
  else if(k==="obimg")S.items.find(x=>x.id===a).img=im[0];
  else if(k==="newobras")fs.forEach((x,i)=>S.items.push({id:uid(),tipo:"obra",col:a,titulo:x.name.replace(/\.[^.]+$/,"").replace(/[-_]+/g," "),desc:"",img:im[i]}));
  commit();redraw();return}
 const c=d.c;if(!c)return;const[k,id,key]=c.split("|");let o;
 if(k==="ob"){const[p,ob]=id.split(".");o=S.items.find(x=>x.id===p).obras.find(x=>x.id===ob)}else o=(k==="items"?S.items:k==="cols"?S.cols:S.cfg[k]).find(x=>x.id===id);
 if(!o)return;let v=t.type==="checkbox"?(d.inv?(t.checked?0:1):(t.checked?1:0)):t.type==="number"?(t.value===""?undefined:Number(t.value)):t.value;
 if(v===undefined)delete o[key];else o[key]=v;commit()});

P.addEventListener("submit",async e=>{const f=e.target;
 if(f.id==="a-no"){e.preventDefault();const p=S.items.find(x=>x.id===f.dataset.p),fs=[...f.f.files];if(!fs.length)return;const imgs=await Promise.all(fs.map(x=>shrink(x)));(p.obras=p.obras||[]).push({id:uid(),titulo:f.t.value.trim(),imgs});if(!p.img)p.img=imgs[0];commit();redraw()}
 if(f.id==="a-nu"){e.preventDefault();const u=f.u.value.trim().toLowerCase();if(users().some(x=>x.u===u)){toast("Ese usuario ya existe.");return}if(f.p.value.length<8){toast("La contraseña necesita 8 caracteres o más.");return}const salt=newSalt();users().push({id:uid(),u,salt,hash:await hashPw(f.p.value,salt),rol:f.r.value});save();body();toast("Usuario agregado. Publicá datos.json para que pueda entrar desde otros dispositivos.")}});
})();
