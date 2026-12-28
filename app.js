/* ORLANDO 2027 · app.js · lógica 100% offline (sin librerías) */
"use strict";

/* ---------- utilidades ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const money = n => "$" + Math.round(n).toLocaleString("es-US");

/* ---------- estado: grupo + plan (localStorage) ---------- */
let group = {adults:4, kids10:3, kids3:0, h10:150, h3:110, ageYoung:10};
let plan = new Set();
let alts = {}; // fecha -> índice de opción elegida (plan alternativo por día)
try{
  const g = JSON.parse(localStorage.getItem("orlando2027group")||"null"); if(g) group = Object.assign({h10:150,h3:110,ageYoung:10}, g);
  const p = JSON.parse(localStorage.getItem("orlando2027plan")||"[]"); plan = new Set(p);
  const al = JSON.parse(localStorage.getItem("orlando2027alts")||"{}"); if(al&&typeof al==="object"&&!Array.isArray(al)) alts = al;
}catch(e){}
/* v11: sanea IDs eliminados y decisiones guardadas de versiones anteriores. */
plan = new Set([...plan].filter(id=>findItem(id)));
localStorage.setItem("orlando2027plan",JSON.stringify([...plan]));
if(localStorage.getItem("orlando2027cleanV11")!=="1"){
  alts = {};
  localStorage.setItem("orlando2027alts","{}");
  localStorage.setItem("orlando2027cleanV11","1");
}
let strat = "garantiza"; // filtro global: 🎯 atracción mayor garantizada vs 📊 mayor cantidad de atracciones
try{ const st = localStorage.getItem("orlando2027strat"); if(st==="garantiza"||st==="cantidad") strat = st; }catch(e){}
const fOpen = {act:false, food:false, shows:false, snacks:false}; // panel avanzado de filtros abierto (persiste entre re-renders)
function saveState(){
  localStorage.setItem("orlando2027group", JSON.stringify(group));
  localStorage.setItem("orlando2027plan", JSON.stringify([...plan]));
}
const groupSize = () => group.adults + group.kids10 + group.kids3;
/* costo del grupo para un item con precios {a,c}: 10+ pagan adulto */
function groupCost(item){
  const nA = group.adults + group.kids10;
  return item.a*nA + (item.c==null ? item.a : item.c)*group.kids3;
}
function perPerson(item){ return "Adulto/10+ " + money(item.a) + (item.c!=null ? " · Niño 3-9 " + money(item.c) : " · Niño 3-9 = tarifa adulta"); }

/* ---------- buscador de items para Mi Plan ---------- */
function findItem(id){
  return ACTIVIDADES.find(a=>a.id===id) || COMIDA.find(r=>r.id===id) || null;
}
function togglePlan(id, btn){
  if(plan.has(id)){ plan.delete(id); btn.classList.remove("in-plan"); btn.textContent = "⭐ Mi Plan"; }
  else{ plan.add(id); btn.classList.add("in-plan"); btn.textContent = "✔ En tu plan"; }
  saveState(); updateBadge(); renderMiPlan();
}
function updateBadge(){ const b = $("#plan-count"); if(b) b.textContent = plan.size;
  document.querySelectorAll(".plan-n").forEach(x=>x.textContent = plan.size); }

/* ---------- tabs: barra superior + navegación inferior + hoja "Más" (móvil) ---------- */
const PRIMARY_TABS = ["ahora","itinerario","actividades","comida","miplan"];
function selectTab(name){
  document.querySelectorAll(".tab,.mnav-btn").forEach(b=>{
    if(b.dataset && b.dataset.tab===name) b.classList.add("active"); else b.classList.remove("active");
  });
  const more = $("#mnav-more");
  if(more){ if(PRIMARY_TABS.indexOf(name)>=0) more.classList.remove("active"); else more.classList.add("active"); }
  document.querySelectorAll(".tab-panel").forEach(p=>p.classList.remove("active"));
  const panel = $("#tab-"+name);
  if(panel) panel.classList.add("active");
  if(name==="miplan") renderMiPlan();
  if(name==="ahora") renderAhora();
  const sheet = $("#msheet"); if(sheet) sheet.hidden = true;
  window.scrollTo({top:0,behavior:"smooth"});
  /* tablets (768-999px): barra superior con scroll horizontal → centra la pestaña activa */
  if(window.matchMedia && window.matchMedia("(min-width:768px) and (max-width:999px)").matches){
    const tb = document.querySelector('#tabs .tab[data-tab="'+name+'"]');
    if(tb && tb.scrollIntoView){ try{ tb.scrollIntoView({block:"nearest",inline:"center"}); }catch(e){} }
  }
}
function initTabs(){
  const fab = $("#fab-top");
  if(fab){
    fab.addEventListener("click", ()=>window.scrollTo({top:0,behavior:"smooth"}));
    if(typeof window.addEventListener === "function"){
      window.addEventListener("scroll", ()=>{
        if((window.scrollY||0) > 450) fab.classList.add("show"); else fab.classList.remove("show");
      }, {passive:true});
    }
  }
}

/* ---------- configuración de grupo ---------- */
function initGroup(){
  const a=$("#g-adults"),k10=$("#g-kids10"),k3=$("#g-kids3"),h10=$("#g-h10"),h3=$("#g-h3"),ay=$("#g-ageyoung");
  a.value=group.adults; k10.value=group.kids10; k3.value=group.kids3; h10.value=group.h10; h3.value=group.h3; ay.value=group.ageYoung;
  function refresh(){
    group = {adults:+a.value||0, kids10:+k10.value||0, kids3:+k3.value||0, h10:Math.min(200,Math.max(90,+h10.value||150)), h3:Math.min(200,Math.max(80,+h3.value||110)), ageYoung:Math.min(17,Math.max(0,+ay.value||10))};
    saveState(); renderAll();
  }
  [a,k10,k3,h10,h3,ay].forEach(i=>i.addEventListener("change",refresh));
}

/* ---------- componentes HTML ---------- */
function planBtn(id){
  const on = plan.has(id);
  return `<button class="btn btn-plan ${on?"in-plan":""}" data-plan="${id}">${on?"✔ En tu plan":"⭐ Mi Plan"}</button>`;
}
function crowdDots(n){
  let s=""; for(let i=1;i<=10;i++) s += `<span class="dot ${i<=n?"on":""}"></span>`;
  return `<span class="crowd" title="Multitud esperada ${n}/10">${s}<em>${n}/10</em></span>`;
}
function thrillBar(n){
  let s=""; for(let i=1;i<=5;i++) s += `<span class="dot ${i<=n?"on t":""}"></span>`;
  return `<span class="crowd">${s}</span>`;
}
/* delegación global: Mi Plan, comparador de opciones y plan por día */
document.addEventListener("click", e=>{
  const b = e.target.closest("[data-plan]"); if(b){ togglePlan(b.dataset.plan, b); return; }
  const cmp = e.target.closest("[data-cmp]");
  if(cmp){
    const p = document.getElementById("cmp-"+cmp.dataset.cmp);
    if(p){ p.hidden = !p.hidden; cmp.setAttribute("aria-expanded", String(!p.hidden));
           cmp.textContent = p.hidden ? "⚖️ Comparar con lo recomendado" : "🔼 Ocultar comparación"; }
    return;
  }
  const pk = e.target.closest("[data-pick]");
  if(pk){
    const parts = pk.dataset.pick.split(":"); const date = parts[0], n = +parts[1];
    const i = DIAS.findIndex(x=>x.date===date); if(i<0) return;
    const recoIdx = DIAS[i].options.findIndex(o=>o.reco);
    if(n===recoIdx) delete alts[date]; else alts[date] = n;
    localStorage.setItem("orlando2027alts", JSON.stringify(alts));
    renderItinerario();
    const card = document.querySelectorAll("#tab-itinerario .day-card")[i];
    if(card && card.scrollIntoView) card.scrollIntoView({block:"start",behavior:"smooth"});
    return;
  }
  const sf = e.target.closest("[data-strat]");
  if(sf){ const m = sf.dataset.strat; if(m==="garantiza"||m==="cantidad"){ strat = m; localStorage.setItem("orlando2027strat", strat); renderItinerario(); } return; }
  const rs = e.target.closest("#reset-alts");
  if(rs){ alts = {}; localStorage.setItem("orlando2027alts","{}"); renderItinerario(); return; }
  /* v10: filas expandibles del cronograma NYE (atracciones + decisiones en tiempo real) */
  const ny = e.target.closest("[data-nye]");
  if(ny){ const row = document.getElementById("nyed"+ny.dataset.nye); if(row){ row.hidden = !row.hidden; ny.setAttribute("aria-expanded", String(!row.hidden)); } return; }
  /* ---------- v8 móvil: navegación, hoja Más, filtros (chips/toggle/reset), acordeón de días ---------- */
  const mr = e.target.closest("#mnav-more");
  if(mr){ const s = $("#msheet"); if(s) s.hidden = !s.hidden; return; }
  const sc = e.target.closest("[data-sheet-close]");
  if(sc){ const s = $("#msheet"); if(s) s.hidden = true; return; }
  const tbs = e.target.closest("[data-tab]");
  if(tbs){ selectTab(tbs.dataset.tab); return; }
  const rr = e.target.closest("[data-reset]");
  if(rr){
    const k = rr.dataset.reset;
    if(k==="act") Object.assign(actF,{park:"",cat:"",age:15,restr:"",thrill:5,sort:"park"});
    if(k==="food") Object.assign(foodF,{zone:"",service:"",protein:0,sort:"protein",q:"",family:"",show:"cards"});
    if(k==="shows") Object.assign(showF,{park:"",type:"",seat:""});
    if(k==="snacks") Object.assign(snackF,{park:"",tipo:"",hype:false,max:0,q:""});
    renderActividades(); renderComida(); renderShows(); renderSnacks();
    return;
  }
  const ft = e.target.closest("[data-ftoggle]");
  if(ft){
    const bar = ft.closest(".filter-bar");
    if(bar){
      const open = !bar.classList.contains("open");
      const key = (bar.id||"").replace("fb-","");
      fOpen[key] = open;
      if(open) bar.classList.add("open"); else bar.classList.remove("open");
      ft.setAttribute("aria-expanded", String(open));
    }
    return;
  }
  const ap = e.target.closest("[data-apark]");
  if(ap){ actF.park = ap.dataset.apark; renderActividades(); return; }
  const fz = e.target.closest("[data-fzone]");
  if(fz){ foodF.zone = fz.dataset.fzone; renderComida(); return; }
  const fk = e.target.closest("[data-fkcat]");
  if(fk){ foodF.zone = fk.dataset.fkcat; renderComida(); return; }
  const fcat = e.target.closest("[data-fcat]");
  if(fcat){ foodF.zone = fcat.dataset.fcat; renderComida(); return; }
  const skp = e.target.closest("[data-showpark]");
  if(skp){ showF.park = skp.dataset.showpark; renderShows(); return; }
  const shp = e.target.closest("[data-sfhype]");
  if(shp){ snackF.hype = !snackF.hype; renderSnacks(); return; }
  const nd = e.target.closest("[data-nowday]");
  if(nd){ nowDay = nd.dataset.nowday; renderAhora(); return; }
  const cd = e.target.closest("[data-ccday]");
  if(cd){
    const ci = DIAS.findIndex(x=>x.date===cd.dataset.ccday);
    const card = document.querySelectorAll("#tab-itinerario .day-card")[ci];
    if(card){ card.classList.remove("collapsed"); if(card.scrollIntoView){ try{ card.scrollIntoView({block:"start",behavior:"smooth"}); }catch(err){} } }
    return;
  }
  const dh = e.target.closest(".day-head");
  if(dh){ const card = dh.closest(".day-card"); if(card){ if(card.classList.contains("collapsed")) card.classList.remove("collapsed"); else card.classList.add("collapsed"); } return; }
  const tg = e.target.closest("[data-tabgo]");
  if(tg){ e.preventDefault(); const tb = document.querySelector("#tabs .tab[data-tab=\""+tg.dataset.tabgo+"\"]"); if(tb && tb.click) tb.click(); }
});

/* ---------- cuenta regresiva (header) ---------- */
function renderCountdown(){
  const el = $("#countdown"); if(!el) return;
  const today = new Date(); today.setHours(0,0,0,0);
  const dias = Math.round((new Date(VIAJE.inicio+"T12:00:00")-today)/86400000);
  let viaje;
  if(dias>0) viaje = `🛫 Faltan <strong>${dias} día${dias===1?"":"s"}</strong> para el viaje (31 dic 2026)`;
  else if(dias>-12) viaje = `🎢 ¡Viaje en curso! Día ${Math.min(12,1-dias)} de 12`;
  else viaje = `✅ Viaje completado — ¡a planear el siguiente!`;
  const next = VENCIMIENTOS.map(v=>({f:v.f,label:v.label,d:Math.round((new Date(v.f+"T12:00:00")-today)/86400000)}))
    .filter(v=>v.d>=0).sort((a,b)=>a.d-b.d)[0];
  el.innerHTML = `${viaje} · ${next?`próximo vencimiento: <strong>${esc(next.label)}</strong> — ${next.d===0?"<strong>¡ES HOY!</strong>":`en ${next.d} día${next.d===1?"":"s"}`} <span class="muted">(${esc(next.f)})</span>`:"sin vencimientos pendientes"} — <a href="#" data-tabgo="prep">ver checklist completo 📋</a>`;
}

/* ---------- TAB: DÍA A DÍA ---------- */
/* v5: recomendaciones de comida del parque que toca ese día */
function actionIcon(text){
  const s=String(text||"").toLowerCase();
  if(/reserva|host stand|cena|almuerzo|comida|restaurante|menú|mythos|bigfire|palm|dragon|crêperie|crab/.test(s)) return "🍽️";
  if(/shuttle|bus universal|fil[a]? de bus/.test(s)) return "🚌";
  if(/uber|mco|vuelo|aeropuerto|traslado|regreso|salida hacia/.test(s)) return "🚗";
  if(/show|grinch|desfile|macy|concierto|castillo|fiesta|teatro|coro|celestina|snoggletog/.test(s)) return "🎭";
  if(/foto|photopass|árbol|árboles|luces|iluminado/.test(s)) return "📸";
  if(/compra|outlet|tienda|primark|target|walmart/.test(s)) return "🛍️";
  if(/descans|siesta|hotel|dormir|desayuno/.test(s)) return "🏨";
  if(/lluvia|clima|frío|radar/.test(s)) return "🌦️";
  return "🎢";
}
function dayFoodHTML(d){
  const ids = (typeof COMIDA_DIA==="object" && COMIDA_DIA[d.date]) || [];
  const items = ids.map(id=>COMIDA.find(r=>r.id===id)).filter(Boolean);
  if(!items.length) return "";
  return `<div class="day-food"><h4>🍴 Dónde comer hoy <small>· estado de reserva + rutas Uber/bus Universal</small></h4><ul class="tight">`
    + items.map(r=>`<li>${SERVICE_ICON[r.service]||"🍴"} <strong>${esc(r.name)}</strong> ${reservationStatusHTML(r,true)} <span class="mut">${esc(parkChip(r))} · ${esc(r.note)}${r.famoso?` · ⭐ ${esc(r.famoso)}`:""}</span> ${walkLink(r)}${uberLink(r)}${resLink(r)}${menuLink(r)}${dirLine(r)?` <span class="mut">${dirLine(r)}</span>`:""}</li>`).join("")
    + `</ul></div>`;
}

/* v11.9 · lenguaje visual de recorrido: una paleta por parque y pasos reales,
   no solo viñetas. Los colores viven en .day-card y se heredan en todas las rutas. */
function parkRouteTheme(d){
  const parks = d.parks || [];
  if(parks.includes("EPCOT")) return "epcot";
  if(parks.includes("Epic")) return "epic";
  if(parks.includes("SeaWorld")) return "seaworld";
  if(parks.some(p=>["USF","IoA","Volcano","CityWalk"].includes(p))) return "universal";
  if(parks.some(p=>["MK","HS","AK","Springs"].includes(p))) return "disney";
  return "orlando";
}
const stepNo = n => String(n+1).padStart(2,"0");
function festStopKind(s){
  const text = (s.zona+" "+s.que).toLowerCase();
  if(/^variante/i.test(s.hora)) return {cls:"is-choice",label:"SUSTITUYE · NO SUMAR"};
  if(/cena protegida|cheers|mythos|the palm|blue dragon|grinchmas 10:15|macy's 17:30|snoggletog/.test(text)) return {cls:"is-anchor",label:"ANCLA · NO MOVER"};
  return {cls:"",label:"SIGUIENTE PARADA"};
}

function renderItinerario(){
  const altDays = DIAS.filter(d=>{ const r=d.options.findIndex(o=>o.reco); return typeof alts[d.date]==="number" && alts[d.date]!==r && d.options[alts[d.date]]; });
  const chips = `<span class="chip">⚖️ En cada día: compara la opción recomendada con la alternativa y elige tu plan (✅) — se guarda en este navegador</span>`
    + (altDays.length?`<span class="chip chip-alt">🔀 Plan alternativo elegido: ${altDays.map(d=>esc(d.label)).join(" · ")}</span><button class="btn btn-chip" id="reset-alts">↺ Volver a los recomendados</button>`:"");
  let h = `<div class="intro-card"><h2>🗓️ Itinerario día a día</h2>
    <p>${esc(META.rango)}</p><p>🏨 ${esc(META.hotel)}</p><p>🌡️ ${esc(META.clima)}</p>
    <p class="gold-rule">💵 ${esc(META.reglaOro)}</p>${visualLegendHTML()}
    <div class="plan-chips">${chips}</div>
    <div class="strat-filter"><span class="sf-label">🧭 Estrategia de día (${DIAS.filter(d=>d.estrategias).length} días de parque):</span>
      <button class="btn btn-strat ${strat==="garantiza"?"on":""}" data-strat="garantiza">🎯 Atracción mayor garantizada</button>
      <button class="btn btn-strat ${strat==="cantidad"?"on":""}" data-strat="cantidad">📊 Mayor cantidad de atracciones</button>
      <span class="sf-hint">Cada modo ordena sus ventanas de MENOR a MAYOR ocupación proyectada. En los días con tarjeta 🎄 festiva, sus anclas y reservas se conservan en ambos modos; solo cambian las atracciones flexibles.</span></div>${ccStripHTML()}</div>`;
  const mobDays = !!(window.matchMedia && window.matchMedia("(max-width:767px)").matches);
  DIAS.forEach((d,i)=>{
    const hours = Object.entries(d.hours).map(([k,v])=>`<tr><td>${esc(PARQUES[k]||k)}</td><td>${esc(v)}</td></tr>`).join("");
    const events = (d.events||[]).map(e=>`<li>${esc(e)}</li>`).join("");
    const warns = (d.warnings||[]).map(w=>`<li>${esc(w)}</li>`).join("");
    const recoIdx = d.options.findIndex(o=>o.reco);
    const pick = (typeof alts[d.date]==="number" && d.options[alts[d.date]]) ? alts[d.date] : recoIdx;
    const multi = d.options.length>1;
    const opts = d.options.map((o,i)=>{
      const chosen = i===pick;
      return `
      <div class="option ${o.reco?"reco":""} ${chosen?"chosen":""}">
        <h4>${o.reco?"⭐ RECOMENDADO":""}${chosen?`<span class="chosen-tag">${o.reco?"ACTIVO":"PLAN ELEGIDO"}</span>`:""} · ${esc(o.title)}</h4>
        <p>${esc(o.summary)}</p>
        <ol class="option-steps" aria-label="Pasos del plan">${(o.steps||[]).map(s=>`<li><span class="step-type-icon" aria-hidden="true">${actionIcon(s)}</span><span>${esc(s)}</span></li>`).join("")}</ol>
        ${multi?`<div class="opt-actions">
          ${!chosen?`<button class="btn btn-pick" data-pick="${d.date}:${i}">✅ Usar este plan</button>`
                   :(o.reco?"":`<button class="btn btn-pick" data-pick="${d.date}:${recoIdx}">↩ Volver al recomendado</button>`)}
          ${o.reco?"":`<button class="btn btn-cmp" data-cmp="${d.date}" aria-expanded="false">⚖️ Comparar con lo recomendado</button>`}
        </div>`:""}
      </div>`;
    }).join("");
    const altOpt = d.options.find((o,i)=>i!==recoIdx && o.vs);
    const panel = (multi && altOpt) ? `
      <div class="cmp-panel" id="cmp-${d.date}" hidden>
        <div class="cmp-col reco">
          <h5>⭐ ${esc(d.options[recoIdx].title)}</h5>
          <h6 class="pro-t">✅ Por qué es la base del día</h6>
          <p class="tip">${esc(altOpt.vs.baseReco)}</p>
        </div>
        <div class="cmp-col alt">
          <h5>🔀 ${esc(altOpt.title)}</h5>
          <h6 class="pro-t">👍 Qué ganas si cambias</h6>
          <ul class="tight pro">${altOpt.vs.aFavor.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
          <h6 class="warn-t">⚠️ Qué pierdes si cambias</h6>
          <ul class="tight warn">${altOpt.vs.enContra.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
        </div>
        <div class="cmp-foot">🗓️ <strong>Cuándo tiene sentido cambiar:</strong> ${esc(altOpt.vs.cambiaSi)}
          <button class="btn btn-pick" data-pick="${d.date}:${d.options.indexOf(altOpt)}">🔀 Elegir el plan alternativo</button></div>
      </div>` : "";
    const occ = d.ocupacion ? `
      <div class="occ-full ${d.ocupacion.pct>=80?"occ-hi":d.ocupacion.pct>=65?"occ-mid":"occ-lo"}">
        <div class="occ-head"><strong>📊 Ocupación proyectada: ${d.ocupacion.pct}%</strong>
          <span class="occ-rango">rango ${esc(d.ocupacion.rango)} · crowd ${d.crowd}/10</span>
          <span class="occ-meter"><i style="width:${d.ocupacion.pct}%"></i></span></div>
        <p class="tip">${esc(d.ocupacion.porQue)}</p>
        <p class="muted small">Modelo histórico orientativo, no aforo ni espera en vivo. Las decisiones del recorrido conservan primero las reservas confirmadas.</p>
      </div>` : "";
    const theme = parkRouteTheme(d);
    const fest = (typeof RUTAS_FESTIVAS!=="undefined" && RUTAS_FESTIVAS[d.date]) || null;
    const festBox = fest ? `<section class="fest-route" aria-label="Ruta festiva numerada por sectores">
      <div class="fest-head"><div class="route-heading"><span class="route-eyebrow">MAPA DE RUTA · ${fest.sectores.length} PARADAS EN ORDEN</span><h5>${esc(fest.titulo)}</h5></div><div class="route-head-tags"><span class="fest-badge">${esc(fest.badge)}</span><span class="route-order" aria-label="Seguir del paso 1 al ${fest.sectores.length}">01 <b>→</b> ${stepNo(fest.sectores.length-1)}</span></div></div>
      <p class="fest-rule"><span class="fest-rule-star" aria-hidden="true">★</span><span><strong>Regla del día:</strong> ${esc(fest.regla)}</span></p>
      <ol class="fest-stops" aria-label="Pasos del recorrido">${fest.sectores.map((s,i)=>{
        const kind = festStopKind(s);
        return `<li class="fest-stop ${kind.cls}"><span class="fest-number"><span class="sr-only">Paso </span>${stepNo(i)}</span><div class="fest-stop-main"><div class="fest-stop-top"><span class="fest-time">${esc(s.hora)}</span><span class="fest-kind">${kind.label}</span></div><strong class="fest-zone">${esc(s.zona)}</strong><p class="fest-what">${esc(s.que)}</p></div></li>`;
      }).join("")}</ol>
      <p class="fest-base">🔎 ${esc(fest.base)}</p></section>` : "";
    const stg = d.estrategias ? d.estrategias[strat] : null;
    const stgSteps = stg ? stg.pasos.slice().sort((a,b)=>a.occ-b.occ) : [];
    const sbox = stg ? `
      <div class="strat-box" aria-label="Recorrido numerado de atracciones">
        <div class="strat-head"><div class="route-heading"><span class="route-eyebrow">RECORRIDO OPERATIVO · ${stgSteps.length} ETAPAS</span><h5>${strat==="garantiza"?"🎯 Atracción mayor garantizada":"📊 Mayor cantidad de atracciones"} <small>· de menor a mayor ocupación</small></h5></div><span class="route-order" aria-label="Seguir del paso 1 al ${stgSteps.length}">01 <b>→</b> ${stepNo(stgSteps.length-1)}</span></div>
        <p class="tip strat-brief">${esc(stg.desc)}</p>
        <ol class="strat-win" aria-label="Etapas de la estrategia">${stgSteps.map((w,i)=>`
          <li class="strat-step"><span class="strat-number"><span class="sr-only">Paso </span>${stepNo(i)}</span><div class="strat-step-main"><div class="win-top"><span class="win-h">⏱️ ${esc(w.h)}</span><span class="win-occ ${w.occ>=80?"occ-hi":w.occ>=65?"occ-mid":"occ-lo"}">📊 ${w.occ}% ocupación</span></div>
            <ul class="strat-actions">${w.items.map(it=>`<li><span class="strat-action-arrow" aria-hidden="true">${actionIcon(it)}</span><span>${esc(it)}</span></li>`).join("")}</ul></div></li>`).join("")}
        </ol>
      </div>` : "";
    h += `<article class="day-card route-${theme}${d.date===HOY_ISO?" hoy":""}${mobDays&&i>0?" collapsed":""}" data-park-theme="${theme}">
      <header class="day-head"><h3>${esc(d.label)}</h3><span class="theme">${esc(d.theme)}</span>${crowdDots(d.crowd)}${d.date===HOY_ISO?`<span class="chip chip-hoy">📍 HOY</span>`:""}<span class="day-chev" aria-hidden="true">▾</span></header>
      <div class="day-grid">${occ}
        <div>${hours?`<h5>🕐 Horarios publicados · consulta 27-dic</h5><table class="mini-table">${hours}</table>`:`<h5>🕐 Sin parque programado</h5><p class="muted small">No aplica horario de parque en el plan vigente.</p>`}</div>
        <div>${events?`<h5>📌 Eventos</h5><ul class="tight">${events}</ul>`:""}
             ${warns?`<h5 class="warn-t">⚠️ Alertas</h5><ul class="tight warn">${warns}</ul>`:""}
             ${d.weather?`<h5>🌡️☀️🌧️ Pronóstico Open-Meteo · consulta 28-dic</h5><p class="tip">Máx ${d.weather.hi}°C (${d.weather.hiF}°F) · Mín ${d.weather.lo}°C (${d.weather.loF}°F) · 🌅 ${d.weather.sr} → 🌇 ${d.weather.ss} · 🌧️ ${d.weather.mm} mm previstos · probabilidad máx. ${d.weather.prob}% · pronóstico, no observación en vivo</p>`:""}
             ${d.transport?`<h5>🚗🚌 Cómo nos movemos</h5><p class="tip">${esc(d.transport)}</p>`:""}
              ${d.planB?`<h5>🌧️ Plan B · lluvia o frío</h5><p class="tip">${esc(d.planB)}</p>`:""}</div>
      </div>
      ${sbox}
      ${festBox}
      ${dayFoodHTML(d)}
      <div class="options">${opts}${panel}</div>
    </article>`;
  });
  $("#tab-itinerario").innerHTML = h;
}

/* ---------- TAB: CLAVES ---------- */
function renderInfo(){
  const fuentes=(typeof FUENTES!=="undefined"?FUENTES:[]).map(f=>`<article class="card"><div class="chips"><span class="chip ${f.type==="Oficial"?"park":f.type==="Modelo"?"hype":""}">${esc(f.type)}</span><span class="chip">Consulta: ${esc(f.date)}</span></div><h4>${esc(f.name)}</h4><p class="pnote">${esc(f.scope)}</p><div class="chips link-chips"><a class="chip res" href="${esc(f.url)}" target="_blank" rel="noopener">🔗 Abrir fuente</a></div></article>`).join("");
  $("#tab-info").innerHTML=`<div class="intro-card"><h2>ℹ️ Claves y fuentes del viaje</h2><p>${esc(META.actualizacion)}. Las reglas siguientes aplican al plan vigente, sin historial de alternativas descartadas.</p></div><div class="claves-grid">${CLAVES.map(c=>`<div class="clave-card"><h4>${esc(c.t)}</h4><p>${esc(c.d)}</p></div>`).join("")}</div><h3 class="sect">🔗 Fuentes y fecha de consulta</h3><div class="intro-card"><p><strong>Oficial</strong> = operador del servicio · <strong>Secundaria</strong> = complemento editorial · <strong>Experiencia</strong> = relato individual de Reddit, no garantía · <strong>Modelo</strong> = pronóstico, no observación en vivo. Los enlaces necesitan conexión; el resto del plan funciona offline.</p></div><div class="cards">${fuentes}</div>`;
}


/* ---------- TAB: HOTEL (ficha de Dockside Inn & Suites · v11.6) ---------- */
function renderHotel(){
  const H = (typeof HOTEL_INFO==="object" && HOTEL_INFO) ? HOTEL_INFO : null;
  if(!H){ $("#tab-hotel").innerHTML = `<div class="intro-card"><h2>🏨 Hotel</h2><p>Sin datos del hotel.</p></div>`; return; }
  const venueCard = v=>`<article class="card">
    <div class="card-top"><h4>${esc(v.name)}</h4></div>
    <div class="chips"><span class="chip park">${esc(v.tipo||"")}</span>${v.donde?`<span class="chip">📍 ${esc(v.donde)}</span>`:""}${v.tel?`<span class="chip">📞 ${esc(v.tel)}</span>`:""}</div>
    <div class="facts"><span>🕐 ${esc(v.horas||"Horario no publicado por el operador")}</span></div>
    ${v.que?`<p>${esc(v.que)}</p>`:""}
    ${v.precio?`<p class="pnote">💵 ${esc(v.precio)}</p>`:""}
    ${v.tip?`<p class="tip">💡 ${esc(v.tip)}</p>`:""}
    <div class="chips link-chips">${v.menu?`<a class="chip res" href="${esc(v.menu)}" target="_blank" rel="noopener">📝 Menú</a>`:""}${v.fuente?`<span class="chip">🔎 ${esc(v.fuente)}</span>`:""}</div>
  </article>`;
  const serv = (H.servicios||[]).map(s=>`<div class="clave-card"><h4>${esc((s.icon?s.icon+" ":"")+(s.t||""))}</h4><p>${esc(s.d||"")}</p></div>`).join("");
  const sh = H.shuttle||{};
  const dest = (sh.destinos||[]).map(d=>`<tr><td><strong>${esc(d.k)}</strong></td><td>${esc(d.v)}</td></tr>`).join("");
  const wf = H.wifi||{};
  const fs = H.freestyle||{};
  const rs = H.roomservice||{};
  const ti = H.tienda||{};
  const list = arr => (arr||[]).map(x=>`<li>${esc(x)}</li>`).join("");
  $("#tab-hotel").innerHTML = `<div class="intro-card"><h2>🏨 ${esc(H.nombre)}</h2>
    <p><strong>📍 ${esc(H.dir)}</strong> · ☎️ ${esc(H.tel)} · reservas ${esc(H.reservas)}</p>
    <p>Check-in <strong>${esc(H.checkin)}</strong> · check-out <strong>${esc(H.checkout)}</strong> · ${esc(H.habitaciones)} · ${esc(H.piscinas)}.</p>
    <div class="chips link-chips"><a class="chip walk" href="${esc(H.mapa)}" target="_blank" rel="noopener">🧭 Ver en Google Maps</a><a class="chip res" href="${esc(H.web)}" target="_blank" rel="noopener">🔗 Web oficial (Loews)</a></div>
    ${H.horasNota?`<p class="pnote">🕐 ${esc(H.horasNota)}</p>`:""}
    <p class="muted small">Ficha verificada 27/28-dic-2026 con Loews Hotels y Universal Orlando (oficiales) + Orlando Informer (secundario). Las referencias tienen fecha; lo que el operador no publica se identifica como no disponible, sin convertirlo en una tarea. ${esc(H.hermano)}.</p></div>
    <h3 class="sect">🍽️ Dónde comer y tomar algo</h3><div class="cards">${(H.venues||[]).map(venueCard).join("")}</div>
    <h3 class="sect">🛎️ Servicios del hotel</h3><div class="claves-grid">${serv}</div>
    <h3 class="sect">🚌 Bus incluido de Universal a sus parques</h3><div class="intro-card">
      <p>${esc(sh.resumen||"")}</p>
      <div class="facts"><span>⏱️ ${esc(sh.frecuencia||"")}</span><span>🕐 ${esc(sh.horario||"")}</span></div>
      <table class="mini-table full"><tr><th>Destino</th><th>Cómo funciona</th></tr>${dest}</table>
      ${sh.tip?`<p class="tip">💡 ${esc(sh.tip)}</p>`:""}
      <p class="muted small">🔎 ${esc(sh.fuente||"")}</p></div>
    <h3 class="sect">📶 Wi-Fi</h3><div class="intro-card">
      <p><strong>Gratis:</strong> ${esc(wf.gratis||"")}</p>
      <p><strong>Premium:</strong> ${esc(wf.premium||"")}</p>
      ${wf.tip?`<p class="tip">💡 ${esc(wf.tip)}</p>`:""}
      <p class="muted small">🔎 ${esc(wf.fuente||"")}</p></div>
    <h3 class="sect">🥤 Coca-Cola Freestyle y refrescos</h3><div class="intro-card">
      <h4>En los parques</h4><ul class="tight">${list(fs.parque)}</ul>
      <h4>En el hotel</h4><ul class="tight">${list(fs.hotel)}</ul>
      ${fs.promos?`<p class="pnote">🏷️ ${esc(fs.promos)}</p>`:""}
      ${fs.tip?`<p class="tip">💡 ${esc(fs.tip)}</p>`:""}
      <p class="muted small">🔎 ${esc(fs.fuente||"")}</p></div>
    <h3 class="sect">🍕 Comida a la habitación y tienda</h3><div class="cards">
      <article class="card"><div class="card-top"><h4>🍕 Pizza/pollo a la habitación</h4></div>
        <div class="chips"><span class="chip park">🛏️ ${esc(rs.tipo||"")}</span></div>
        <div class="facts"><span>🕐 ${esc(rs.horas||"")}</span></div>
        <p>${esc(rs.detalle||"")}</p>${rs.tip?`<p class="tip">💡 ${esc(rs.tip)}</p>`:""}</article>
      <article class="card"><div class="card-top"><h4>🛍️ ${esc(ti.name||"Tienda del hotel")}</h4></div>
        <div class="chips"><span class="chip park">📍 ${esc(ti.donde||"")}</span></div>
        <div class="facts"><span>🕐 ${esc(ti.horas||"")}</span></div>
        <p>${esc(ti.que||"")}</p>${ti.tip?`<p class="tip">💡 ${esc(ti.tip)}</p>`:""}</article></div>
    <h3 class="sect">📝 Reglas del hotel y datos no publicados</h3><div class="intro-card">
      <h4>Datos útiles de la reserva</h4><ul class="tight">${list(H.notas)}</ul>
      <h4>ℹ️ No publicado por el operador · no son tareas</h4><ul class="tight">${list(H.pendientes)}</ul></div>`;
}

/* ---------- TAB: ACTIVIDADES (filtros multidimensionales) ---------- */
const actF = {park:"", cat:"", age:15, restr:"", thrill:5, sort:"park"};
function actFiltersHTML(){
  const parks = [...new Set(ACTIVIDADES.map(a=>a.park))];
  const cats = [...new Set(ACTIVIDADES.flatMap(a=>a.cat))];
  const restrs = [...new Set(ACTIVIDADES.map(a=>a.restr).filter(Boolean))];
  const chips = [{k:"",l:"Todos",n:ACTIVIDADES.length}].concat(parks.map(p=>({k:p,l:PARQUES[p]||p,n:ACTIVIDADES.filter(a=>a.park===p).length})));
  return `<div class="filter-bar${fOpen.act?" open":""}" id="fb-act">
    <div class="f-tools">
      <button class="btn btn-ghost btn-xs" data-ftoggle aria-expanded="${fOpen.act}">⚙️ Filtros</button>
      <button class="btn btn-ghost btn-xs" data-reset="act">↺ Limpiar</button>
    </div>
    <div class="qparks"><span class="qp-label">📍 Parque:</span>${chips.map(c=>`<button class="qchip ${actF.park===c.k?"on":""}" data-apark="${esc(c.k)}">${esc(c.l)} <b>${c.n}</b></button>`).join("")}</div>
    <div class="f-adv">
      <label>Tipo <select data-f="cat"><option value="">Todos</option>${cats.map(c=>`<option ${actF.cat===c?"selected":""} value="${esc(c)}">${esc(c)}</option>`).join("")}</select></label>
      <label>Apto desde <select data-f="age">${[0,3,5,7,10,13,15].map(a=>`<option ${actF.age===a?"selected":""} value="${a}">${a===0?"cualquier edad":a+" años"}</option>`).join("")}</select></label>
      <label>Restricción <select data-f="restr"><option value="">Todas</option><option value="none" ${actF.restr==="none"?"selected":""}>Sin restricción</option>${restrs.map(r=>`<option ${actF.restr===r?"selected":""} value="${esc(r)}">${esc(r)}</option>`).join("")}</select></label>
      <label>Emoción máx <select data-f="thrill">${[1,2,3,4,5].map(t=>`<option ${actF.thrill===t?"selected":""} value="${t}">${t}/5</option>`).join("")}</select></label>
      <label>Ordenar <select data-f="sort">
        <option value="park" ${actF.sort==="park"?"selected":""}>Por parque</option>
        <option value="costAsc" ${actF.sort==="costAsc"?"selected":""}>Costo grupo ↑</option>
        <option value="costDesc" ${actF.sort==="costDesc"?"selected":""}>Costo grupo ↓</option>
        <option value="thrill" ${actF.sort==="thrill"?"selected":""}>Emoción ↓</option>
      </select></label>
    </div>
  </div>`;
}
function actCard(a){
  const gc = groupCost(a);
  return `<article class="card">
    <div class="card-top"><h4>${esc(a.name)}</h4>${planBtn(a.id)}</div>
    <div class="chips"><span class="chip park">${esc(PARQUES[a.park]||a.park)}</span>${a.cat.map(c=>`<span class="chip">${esc(c)}</span>`).join("")}</div>
    <div class="chips link-chips">${walkLink(a)}</div>
    <p>${esc(a.desc)}</p>
    <div class="facts">
      <span>👶 ${a.minAge===0?"Toda edad":"Desde "+a.minAge+" años"}</span>
      <span>📏 ${a.restr?esc(a.restr):"Sin restricción"}</span>${eligChip(a)}<span class="wait-est" title="Estimado offline: pico típico de mediodía con afluencia media">⏱️ pico ≈${waitRangePeak(a)} min</span>
      <span>🎢 ${thrillBar(a.thrill)}</span>
      <span>⏱️ ~${a.dur} min</span>
      <span>🌅 ${esc(a.best||"")}</span>
    </div>
    <div class="cost"><strong>👥 Grupo: ${money(gc)}</strong> · ${esc(a.note||"")} <span class="pp">(${perPerson(a)})</span></div>
    ${a.tips?`<p class="tip">💡 ${esc(a.tips)}</p>`:""}${eligNote(a)}
  </article>`;
}
function renderActividades(){
  let list = ACTIVIDADES.filter(a=>
    (!actF.park || a.park===actF.park) &&
    (!actF.cat || a.cat.includes(actF.cat)) &&
    a.minAge<=actF.age &&
    (!actF.restr || (actF.restr==="none" ? !a.restr : a.restr===actF.restr)) &&
    a.thrill<=actF.thrill);
  if(actF.sort==="costAsc") list.sort((x,y)=>groupCost(x)-groupCost(y));
  else if(actF.sort==="costDesc") list.sort((x,y)=>groupCost(y)-groupCost(x));
  else if(actF.sort==="thrill") list.sort((x,y)=>y.thrill-x.thrill);
  $("#tab-actividades").innerHTML = `<div class="intro-card"><h2>🎢 Actividades y atracciones</h2>
    <p>${ACTIVIDADES.length} opciones con filtros por parque, tipo, edad, restricción física y emoción. Costos calculados para TU grupo (${groupSize()} personas). Marca ⭐ para armar tu plan.</p></div>`
    + actFiltersHTML()
    + `<p class="count">${list.length} resultados · 🚶 abre la ruta a pie en Google Maps</p><div class="cards">${list.map(actCard).join("")}</div>`;
  $("#tab-actividades").querySelectorAll("[data-f]").forEach(sel=>{
    sel.addEventListener("change", e=>{
      const k = e.target.dataset.f;
      actF[k] = (k==="age"||k==="thrill") ? +e.target.value : e.target.value;
      renderActividades();
    });
  });
}


/* ---------- TAB: COMIDA & PROTEÍNA ---------- */
const foodF = {zone:"", service:"", protein:0, sort:"protein", q:"", family:"", show:"cards"};
function proteinStars(n){ return "🥩".repeat(n) + `<em class="pnum">${n}/5</em>`; }
/* v5: iconos de servicio + ubicación explícita del parque + Google Maps a pie + link oficial de reserva */
const SERVICE_ICON = {"Rápido":"🥡","Mesa":"🍽️","Buffet":"🥘","Familiar":"👨‍👩‍👧","Café/Snack":"☕"};
const PARKS_CERRADOS = ["USF","IoA","Epic","Volcano","MK","EPCOT","HS","AK","SeaWorld"];
function parkChip(r){ const p = PARQUES[r.park]||r.park; return PARKS_CERRADOS.includes(r.park) ? "📍 Dentro de "+p : "📍 "+p; }
/* v11.5: menú infantil (solo locales CityWalk con menú oficial verificado) */
function kidsLink(r){ const u = KIDS_URLS[r.id]; if(!u) return ""; return `<a class="chip link" href="${u}" target="_blank" rel="noopener" aria-label="Menú infantil de ${esc(r.name)} en pestaña nueva">👶 Menú niños</a>`; }
/* v12.0: rutas externas solo para Uber; dentro de Universal, bus incluido. */
const HOTEL_DESTINO = "Universal's Endless Summer Resort - Dockside Inn & Suites, 7125 Universal Blvd, Orlando, FL 32819";
const UNIVERSAL_BUS_PARKS = ["USF","IoA","Epic","Volcano","CityWalk"];
function gmapsDest(r){ if(r.dest) return r.dest; if(r.place) return r.place; const u = UBI(r); return u ? u.dest : (r.name+", "+(PARQUES[r.park]||"Orlando")+", Orlando, FL"); }
function gmapsWalk(r){ return "https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(gmapsDest(r))+"&travelmode=walking"; }
function gmapsDrive(r){ return "https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(HOTEL_DESTINO)+"&destination="+encodeURIComponent(gmapsDest(r))+"&travelmode=driving"; }
function walkLink(r){ return `<a class="chip walk" href="${gmapsWalk(r)}" target="_blank" rel="noopener" title="Abrir ubicación y recorrido peatonal interno en Google Maps">🚶 Ubicación</a>`; }
function uberLink(r){
  if(UNIVERSAL_BUS_PARKS.includes(r.park)) return `<span class="chip bus-chip" title="Traslado incluido entre Dockside y los parques de Universal">🚌 Bus Universal</span>`;
  return `<a class="chip uber-chip" href="${gmapsDrive(r)}" target="_blank" rel="noopener" title="Ruta en coche desde Dockside; usa la dirección visible para pedir Uber">🚗 Ruta Uber</a>`;
}
/* Dirección visible para copiar en Uber o abrir en el mapa. */
function dirLine(r){
  const u = UBI(r) || (r.place ? { dir: r.place } : null);
  return u ? `<span>🏠 ${esc(u.dir)}</span>` : "";
}
function needsNoReservation(r){ return /no requiere|walk[ -]?in|sin reserva|no acepta reservas/i.test(String(r.res||"")); }
function reservationStatusHTML(r,compact=false){
  const b = typeof RESERVAS_CONFIRMADAS==="object" && RESERVAS_CONFIRMADAS[r.id];
  if(b){
    if(compact) return `<span class="reservation-inline is-confirmed" title="Reserva confirmada: no reservar de nuevo. ${esc(b.confirmations)}">✅ Ya reservado · ${esc(b.date)} · ${esc(b.time)}</span>`;
    return `<div class="reservation-status is-confirmed" role="status" aria-label="Reserva confirmada; no es necesario reservar de nuevo">
      <span class="reservation-check" aria-hidden="true">✓</span><div><strong>RESERVA CONFIRMADA · NO RESERVAR DE NUEVO</strong>
      <span>📅 ${esc(b.date)} · 🕐 ${esc(b.time)} · 👥 ${esc(b.people)}</span>
      <small>⏰ ${esc(b.arrival)}<br>🔖 ${esc(b.confirmations)}</small></div></div>`;
  }
  if(needsNoReservation(r)) return compact ? `<span class="reservation-inline no-res">🥡 Sin reserva</span>` : "";
  return "";
}
function resLink(r){
  if(typeof RESERVAS_CONFIRMADAS==="object" && RESERVAS_CONFIRMADAS[r.id]) return "";
  const u = (typeof RES_URLS==="object" && RES_URLS[r.id]);
  if(needsNoReservation(r)) return u ? `<a class="chip info-link" href="${u}" target="_blank" rel="noopener" title="Sitio oficial; este local es walk-in y no necesita reserva">🔗 Sitio oficial</a>` : "";
  return u ? `<a class="chip book" href="${u}" target="_blank" rel="noopener" title="Este restaurante no tiene una reserva cargada en la guía">📅 Reserva opcional</a>` : "";
}
function menuLink(r){ const u = (typeof MENU_URLS==="object" && MENU_URLS[r.id]); return u ? `<a class="chip info-link" href="${u}" target="_blank" rel="noopener" title="Ver el menú oficial de este restaurante en una pestaña nueva">📝 Menú</a>` : ""; }
function visualLegendHTML(){
  return `<div class="visual-legend" aria-label="Significado de los colores"><span class="legend-done">✅ Confirmado / listo</span><span class="legend-info">ℹ️ Información / sin reserva</span><span class="legend-reco">⭐ Recomendado</span><span class="legend-warn">⚠️ Importante</span></div>`;
}
function reservationSummaryHTML(){
  const all = typeof RESERVAS_CONFIRMADAS==="object" ? Object.values(RESERVAS_CONFIRMADAS) : [];
  const count = all.reduce((n,b)=>n+b.count,0);
  return `<div class="booking-overview"><span class="booking-overview-icon" aria-hidden="true">✓</span><div><strong>${count} confirmaciones activas · ${all.length} comidas</strong><span>Están identificadas en verde y <b>no muestran botón de reservar</b>. Disney Springs 4-ene y despedida 10-ene siguen sin reserva asignada.</span></div></div>`;
}

const SNACK_LBL = {cafe:"☕ Café",helado:"🍦 Helado",postre:"🍰 Postre/Dulce",snack:"🍿 Snack salado",bebida:"🥤 Bebida dulce"};
const HOY_ISO = (()=>{ const n=new Date(); return n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0"); })();

/* v11.5: categoría por zona independiente (IoA · Universal Studios · CityWalk) + detalle
   CityWalk: plato más especial y menú infantil verificado */
const ZONA_ORDER = ["IoA","USF","CityWalk"];
const ZONA_LBL = { IoA:"🏝️ Islands of Adventure (IoA)", USF:"🎬 Universal Studios Florida (USF)", CityWalk:"🌴 CityWalk (sin entrada de parque)" };
function zoneCat(r){ const z = ZONA_ORDER.find(k=>r.park===k); return z||r.zone||r.park; }
function zoneChip(r){ const z = zoneCat(r); const p = PARQUES[r.park]||r.park; return ZONA_ORDER.includes(r.park) ? "📍 "+(ZONA_LBL[r.park]||p) : "📍 "+p; }
function foodFiltersHTML(){
  const zones = [...new Set(COMIDA.map(r=>r.zone))].sort();
  const cats  = [...new Set(COMIDA.map(r=>zoneCat(r)))];
  const services = [...new Set(COMIDA.map(r=>r.service))];
  const catChips = [{k:"",l:"Todas",n:COMIDA.length}].concat(cats.map(z=>({k:z,l:(ZONA_LBL[z]||z),n:COMIDA.filter(r=>zoneCat(r)===z).length})));
  return `<div class="filter-bar${fOpen.food?" open":""}" id="fb-food">
    <div class="f-tools">
      <input type="search" data-f="q" value="${esc(foodF.q)}" placeholder="🔎 nombre o plato…">
      <button class="btn btn-ghost btn-xs" data-ftoggle aria-expanded="${fOpen.food}">⚙️ Filtros</button>
      <button class="btn btn-ghost btn-xs" data-reset="food">↺ Limpiar</button>
    </div>
    <div class="qparks"><span class="qp-label">📍 Categoría:</span>${catChips.map(c=>`<button class="qchip ${foodF.zone===c.k?"on":""}" data-fzone="${esc(c.k)}">${esc(c.l)} <b>${c.n}</b></button>`).join("")}</div>
    <div class="f-adv">
      <label>Servicio <select data-f="service"><option value="">Todos</option>${services.map(s=>`<option ${foodF.service===s?"selected":""} value="${esc(s)}">${esc(s)}</option>`).join("")}</select></label>
      <label>Proteína mín <select data-f="protein">${[0,3,4,5].map(p=>`<option ${foodF.protein===p?"selected":""} value="${p}">${p===0?"cualquiera":p+"/5"}</option>`).join("")}</select></label>
      <label>Ordenar <select data-f="sort">
        <option value="protein" ${foodF.sort==="protein"?"selected":""}>Proteína/$ ↓</option>
        <option value="costAsc" ${foodF.sort==="costAsc"?"selected":""}>Costo grupo ↑</option>
        <option value="costDesc" ${foodF.sort==="costDesc"?"selected":""}>Costo grupo ↓</option>
        <option value="zone" ${foodF.sort==="zone"?"selected":""}>Por zona</option>
      </select></label>
      <label>Familia <select data-f="family"><option value="">Cualquiera</option><option value="kids" ${foodF.family==="kids"?"selected":""}>Con menú infantil</option></select></label>
      <label>Vista <select data-f="show">
        <option value="cards" ${foodF.show==="cards"?"selected":""}>Tarjetas</option>
        <option value="group" ${foodF.show==="group"?"selected":""}>Lista por zonas</option>
        <option value="cats"  ${foodF.show==="cats"?"selected":""}>Lista por categorías</option>
      </select></label>
    </div>
  </div>`;
}
function foodCard(r){
  const gc = groupCost(r);
  return `<article class="card ${r.protein>=5?"top-protein":""} ${RESERVAS_CONFIRMADAS[r.id]?"has-confirmed-reservation":""}">
    <div class="card-top"><h4>${r.protein>=5?"🏆 ":""}${esc(r.name)}</h4>${planBtn(r.id)}</div>
    ${reservationStatusHTML(r)}
    <div class="chips"><span class="chip park">${esc(zoneChip(r))}</span><span class="chip">${SERVICE_ICON[r.service]||"🍴"} ${esc(r.service)}</span>${r.sub?`<span class="chip sub">${SNACK_LBL[r.sub]||esc(r.sub)}</span>`:""}<span class="chip protein">${proteinStars(r.protein)}</span><span class="chip">${esc(r.zone)}</span>${r.priceVerified===true?`<span class="chip">✓ Menú 27-dic</span>`:`<span class="chip">≈ Precio estimado</span>`}${r.hype?`<span class="chip hype">⭐ Viral</span>`:""}${!RESERVAS_CONFIRMADAS[r.id]?reservationStatusHTML(r,true):""}</div>
    <div class="chips link-chips">${walkLink(r)}${uberLink(r)}${resLink(r)}${menuLink(r)}${kidsLink(r)}</div>
    ${r.famoso?`<p class="pnote famoso">⭐ <strong>El más famoso:</strong> ${esc(r.famoso)}</p>`:""}
    ${r.kids?`<p class="pnote kids">👶 <strong>Para niños:</strong> ${esc(r.kids)}</p>`:""}
    <p class="pnote">${esc(r.proteinNote)}</p>
    <div class="facts">
      ${dirLine(r)}
      <span>🍽️ ${esc(r.dishes)}</span>
      <span>💺 ${esc(r.seating)}</span>
      <span>📅 ${RESERVAS_CONFIRMADAS[r.id]?"Ya gestionada · no requiere otra reserva":esc(r.res)}</span>
    </div>
    <div class="cost"><strong>👥 Grupo: ~${money(gc)}</strong> · ${esc(r.note)} <span class="pp">(${perPerson(r)})</span></div>
    ${r.tips?`<p class="tip">💡 ${esc(r.tips)}</p>`:""}
  </article>`;
}
/* v11.5: lista agrupada por zona/categoría (IoA · USF · CityWalk) */
function foodListHTML(list, byCat){
  if(!list.length) return '<div class="intro-card"><p>Sin resultados con estos filtros: quita alguno o toca ↺ Limpiar.</p></div>';
  const order = ["IoA","USF","CityWalk"];
  const groups = [];
  list.forEach(r=>{
    const k = byCat ? zoneCat(r) : (r.park===r.zone ? r.zone : (PARQUES[r.park]||r.park)+" · "+r.zone);
    let g = groups.find(x=>x.k===k); if(!g){ g = {k, items:[]}; groups.push(g); }
    g.items.push(r);
  });
  const rank = k => { const i = order.indexOf(k); return i>=0 ? i : order.length; };
  groups.sort((a,b)=> rank(a.k)-rank(b.k) || a.k.localeCompare(b.k));
  return groups.map(g=>{
    const label = ZONA_LBL[g.k] || ("📍 "+g.k);
    return `<h3 class="sect">${esc(label)} <span class="muted small">(${g.items.length})</span></h3>`
      + `<ul class="tight zone-list">${g.items.map(r=>`<li>${SERVICE_ICON[r.service]||"🍴"} <strong>${esc(r.name)}</strong> ${reservationStatusHTML(r,true)} <span class="mut">${esc(zoneChip(r))} · 🥩 ${r.protein}/5 · ${money(groupCost(r))} grupo${r.famoso?` · ⭐ ${esc(r.famoso)}`:""}${r.kids?` · 👶 niños`:""}</span> ${walkLink(r)}${uberLink(r)}${resLink(r)}${menuLink(r)}${kidsLink(r)}</li>`).join("")}</ul>`;
  }).join("");
}
function renderComida(){
  let list = COMIDA.filter(r=>
    (!foodF.zone || zoneCat(r)===foodF.zone) &&
    (!foodF.service || r.service===foodF.service) &&
    (!foodF.family || r.kids) &&
    r.protein>=foodF.protein &&
    (!foodF.q || (r.name+" "+r.dishes).toLowerCase().includes(foodF.q.toLowerCase())));
  if(foodF.sort==="costAsc") list.sort((x,y)=>groupCost(x)-groupCost(y));
  else if(foodF.sort==="costDesc") list.sort((x,y)=>groupCost(y)-groupCost(x));
  else if(foodF.sort==="zone") list.sort((x,y)=>(PARQUES[x.park]||x.park).localeCompare(PARQUES[y.park]||y.park) || x.zone.localeCompare(y.zone));
  else list.sort((x,y)=>y.protein-x.protein || groupCost(x)-groupCost(y));
  const body = foodF.show==="group" ? foodListHTML(list,false) : (foodF.show==="cats" ? foodListHTML(list,true) : `<div class="cards">${list.map(foodCard).join("")}</div>`);
  $("#tab-comida").innerHTML = `<div class="intro-card"><h2>🍗 Comida & análisis proteína/$</h2>
    <p>${COMIDA.length} restaurantes del plan y alternativas vigentes. <strong>Categorías por zona:</strong> Islands of Adventure (IoA), Universal Studios Florida (USF) y CityWalk — cada una con su propia categoría en 📍 Categoría. ✓ Menú 27-dic = precio oficial consultado; ≈ = referencia estimada sin precio publicado. Costos para tu grupo de ${groupSize()}, antes de impuestos/propina salvo indicación.</p>
    ${reservationSummaryHTML()}${visualLegendHTML()}</div>`
    + foodFiltersHTML()
    + `<p class="count">${list.length} resultados · ✅ ya reservado · 🥡 sin reserva · 🚗 ruta para Uber · 🚌 bus incluido Universal · 📝 menú oficial · 🏠 dirección</p>`
    + body;
  $("#tab-comida").querySelectorAll("[data-f]").forEach(el=>{
    const ev = el.type==="search" ? "input" : "change";
    el.addEventListener(ev, e=>{
      const k = e.target.dataset.f;
      foodF[k] = k==="protein" ? +e.target.value : e.target.value;
      renderComida();
      /* el re-render destruye el input: recupera foco y cursor para seguir escribiendo */
      if(k==="q"){ const s = document.querySelector('#tab-comida [data-f="q"]'); if(s){ s.focus(); try{ s.setSelectionRange(s.value.length, s.value.length); }catch(err){} } }
    });
  });
}


/* ---------- TAB: CAFÉ · HELADO · SNACKS (v6: filtros multi-nivel estilo apps pro) ---------- */
const snackF = {park:"", tipo:"", hype:false, max:0, q:""};
const SNACK_ORDER = ["MK","EPCOT","HS","AK","USF","IoA","Epic","Volcano","CityWalk","Springs","Otros"];
function snackAll(){ return COMIDA.filter(r=>r.service==="Café/Snack"); }
function snackFiltered(){
  const q = snackF.q.trim().toLowerCase();
  return snackAll()
    .filter(r=>!snackF.park || r.park===snackF.park)
    .filter(r=>!snackF.tipo || r.sub===snackF.tipo)
    .filter(r=>!snackF.hype || r.hype)
    .filter(r=>!snackF.max || r.a<=snackF.max)
    .filter(r=>!q || (r.name+" "+r.dishes+" "+(r.tips||"")).toLowerCase().includes(q));
}
function snackFiltersHTML(){
  const all = snackAll();
  const parks = SNACK_ORDER.filter(k=>all.some(r=>r.park===k))
    .map(k=>({k, label:k==="Otros"?"🌆 Orlando fuera de parques (hype local)":(PARQUES[k]||k), n:all.filter(r=>r.park===k).length}));
  const types = Object.keys(SNACK_LBL).map(t=>({t,n:all.filter(r=>r.sub===t).length})).filter(x=>x.n>0);
  return `<div class="filter-bar snack-bar${fOpen.snacks?" open":""}" id="fb-snacks">
    <div class="f-tools">
      <input type="search" data-sf="q" value="${esc(snackF.q)}" placeholder="🔎 butterbeer, cookie, poutine…">
      <button class="btn btn-ghost btn-xs" data-ftoggle aria-expanded="${fOpen.snacks}">⚙️ Filtros</button>
      <button class="btn btn-ghost btn-xs" data-reset="snacks">↺ Limpiar</button>
    </div>
    <div class="qparks"><span class="qp-label">📍 Atajo:</span><button class="qchip ${!snackF.park?"on":""}" data-spark="">Todos</button>${parks.map(p=>`<button class="qchip ${snackF.park===p.k?"on":""}" data-spark="${p.k}">${esc(p.label)} <b>${p.n}</b></button>`).join("")}<button class="qchip ${snackF.hype?"on":""}" data-sfhype>⭐ Solo viral</button></div>
    <div class="f-adv">
      <label>📍 Lugar <select data-sf="park"><option value="">Todos los lugares (${all.length})</option>${parks.map(p=>`<option value="${p.k}" ${snackF.park===p.k?"selected":""}>${esc(p.label)} (${p.n})</option>`).join("")}</select></label>
      <label>🍭 Tipo <select data-sf="tipo"><option value="">Todo tipo</option>${types.map(t=>`<option value="${t.t}" ${snackF.tipo===t.t?"selected":""}>${SNACK_LBL[t.t]} (${t.n})</option>`).join("")}</select></label>
      <label>💲 Máx/persona <select data-sf="max">${[[0,"cualquiera"],[6,"hasta $6"],[8,"hasta $8"],[10,"hasta $10"],[14,"hasta $14"]].map(([v,l])=>`<option value="${v}" ${snackF.max===v?"selected":""}>${l}</option>`).join("")}</select></label>
    </div>
  </div>`;
}
function renderSnacks(){
  const list = snackFiltered();
  const all = snackAll();
  const secs = SNACK_ORDER.map(k=>{
    const items = list.filter(r=>r.park===k); if(!items.length) return "";
    const label = k==="Otros" ? "🌆 Orlando fuera de parques · joyas locales con hype" : "📍 "+(PARQUES[k]||k);
  return `<h3 class="sect">${esc(label)} <span class="muted small">(${items.length})</span></h3><div class="cards">${items.map(foodCard).join("")}</div>`;
  }).join("");
  const nHype = all.filter(r=>r.hype).length;
  $("#tab-snacks").innerHTML = `<div class="intro-card"><h2>☕ Café · helado · postres · snacks</h2>
    <p><strong>${all.length} opciones</strong> dentro de los parques y zonas del plan. ${nHype} llevan el sello <span class="chip hype">⭐ Viral</span>. Los precios se marcan como oficiales o estimados en cada tarjeta.</p>
    <p>Combina filtros: <strong>📍 parque donde estás</strong> (o usa los atajos de un toque) + 🍭 tipo + 💲 precio + ⭐ hype + 🔎 búsqueda. Cada tarjeta incluye 🚶 ruta a pie en Google Maps. Puntúan bajo en 🥩 a propósito: son antojo y energía, no sustitutos de comida.</p></div>`
    + snackFiltersHTML()
    + `<p class="count">${list.length} resultados${snackF.hype?" · solo ⭐ viral":""}</p>${secs||'<div class="intro-card"><p>Sin resultados con estos filtros: quita alguno o toca ↺ Limpiar.</p></div>'}`;
  const panel = $("#tab-snacks");
  panel.querySelectorAll("[data-sf]").forEach(el=>{
    const k = el.dataset.sf;
    el.addEventListener(k==="q"?"input":"change", e=>{
      snackF[k] = (k==="hype") ? e.target.checked : (k==="max" ? +e.target.value : e.target.value);
      renderSnacks();
      if(k==="q"){ const s = document.querySelector('[data-sf="q"]'); if(s){ s.focus(); s.setSelectionRange(s.value.length,s.value.length); } }
    });
  });
  panel.querySelectorAll("[data-spark]").forEach(b=>b.addEventListener("click",()=>{ snackF.park = b.dataset.spark; renderSnacks(); }));
  const rs = null; /* reset unificado en data-reset="snacks" (delegación global) */
}

/* ---------- TAB: SHOWS ---------- */
const showF = {park:"", type:"", seat:""};
function cityEventCard(e){
  const routeItem={name:e.name,park:"Otros",place:e.address};
  return `<article class="card event-card ${e.recommended?"event-recommended":""}">
    <div class="event-date"><span aria-hidden="true">${esc(e.icon)}</span><div><strong>${esc(e.dateLabel)}</strong><span>🕐 ${esc(e.time)}</span></div></div>
    <h4>${esc(e.name)}</h4>
    <div class="chips"><span class="chip ${e.recommended?"confirmed-chip":"optional-chip"}">${e.recommended?"⭐ ":"🔀 "}${esc(e.fit)}</span><span class="chip park">${esc(e.type)}</span></div>
    <div class="facts"><span>📍 ${esc(e.place)}</span><span>🏠 ${esc(e.address)}</span><span>💵 ${esc(e.price)}</span><span>👨‍👩‍👧 ${esc(e.family)}</span></div>
    <p class="tip">${e.recommended?"✅":"💡"} ${esc(e.note)}</p>
    <div class="chips link-chips"><a class="chip info-link" href="${esc(e.url)}" target="_blank" rel="noopener">🔗 Fuente y entradas oficiales</a><a class="chip uber-chip" href="${gmapsDrive(routeItem)}" target="_blank" rel="noopener">🚗 Ruta Uber desde Dockside</a></div>
    <p class="muted small">Fuente oficial consultada 28-dic-2026.</p></article>`;
}
function renderShows(){
  const parks = [...new Set(SHOWS.map(s=>s.park))];
  const types = [...new Set(SHOWS.map(s=>s.type))];
  let list = SHOWS.filter(s=>
    (!showF.park || s.park===showF.park) &&
    (!showF.type || s.type===showF.type) &&
    (!showF.seat || (showF.seat==="si" ? s.seat.startsWith("SÍ") : !s.seat.startsWith("SÍ"))));
  const cards = list.map(s=>`<article class="card">
    <h4>${esc(s.name)}</h4>
    <div class="chips"><span class="chip park">${esc(PARQUES[s.park]||s.park)}</span><span class="chip">${esc(s.type)}</span>
    <span class="chip ${s.seat.startsWith("SÍ")?"seat-yes":"seat-no"}">${s.seat.startsWith("SÍ")?"💺 Con asiento":"🧍 De pie"}</span></div>
    <div class="chips link-chips">${walkLink(s)}${uberLink(s)}</div>
    <div class="facts">${dirLine(s)}<span>🕐 ${esc(s.times)}</span>${s.dur?`<span>⏱️ ${s.dur} min</span>`:""}<span>⏰ Llegar: ${esc(s.arrive)}</span><span>🪑 ${esc(s.seat)}</span></div>
    <p class="tip">💡 ${esc(s.note)}</p></article>`).join("");
  $("#tab-shows").innerHTML = `<div class="intro-card"><h2>🎭 Shows, teatro y música en vivo</h2>
    <p><strong>Fecha y hora publicada</strong> = dato oficial · <strong>~</strong> = horario típico o estimado. Las funciones variables no reciben una hora inventada. Los teatros con asiento son pausas de descanso fáciles de identificar con 💺.</p>
    ${visualLegendHTML()}</div>
    <h3 class="sect">🌟 Eventos de Orlando verificados para este viaje</h3><div class="cards">${EVENTOS_ORLANDO.map(cityEventCard).join("")}</div>
    <h3 class="sect">🎢 Shows dentro de los parques y zonas del plan</h3>
    <div class="filter-bar${fOpen.shows?" open":""}" id="fb-shows">
      <div class="f-tools">
        <button class="btn btn-ghost btn-xs" data-ftoggle aria-expanded="${fOpen.shows}">⚙️ Filtros</button>
        <button class="btn btn-ghost btn-xs" data-reset="shows">↺ Limpiar</button>
      </div>
      <div class="qparks"><span class="qp-label">📍 Parque:</span><button class="qchip ${!showF.park?"on":""}" data-showpark="">Todos</button>${parks.map(p=>`<button class="qchip ${showF.park===p?"on":""}" data-showpark="${esc(p)}">${esc(PARQUES[p]||p)}</button>`).join("")}</div>
      <div class="f-adv">
        <label>Tipo <select data-f="type"><option value="">Todos</option>${types.map(t=>`<option ${showF.type===t?"selected":""} value="${esc(t)}">${esc(t)}</option>`).join("")}</select></label>
        <label>Asiento <select data-f="seat"><option value="">Todos</option><option value="si" ${showF.seat==="si"?"selected":""}>Con asiento (descanso)</option><option value="no" ${showF.seat==="no"?"selected":""}>De pie</option></select></label>
      </div>
    </div>
    <p class="count">${list.length} resultados · 🚶 abre la ruta a pie en Google Maps</p><div class="cards">${cards}</div>`;
  $("#tab-shows").querySelectorAll("[data-f]").forEach(sel=>sel.addEventListener("change", e=>{ showF[e.target.dataset.f]=e.target.value; renderShows(); }));
}

/* ---------- TAB: NYE ---------- */
function renderNYE(){
  const fiestas = (NYE.fiestas||[]).map(f=>`<article class="card"><h4>${esc(f.name)}</h4><p class="pnote">📍 ${esc(f.where)}</p><p>${esc(f.what)}</p><div class="chips"><span class="chip">19:00–1:00</span></div></article>`).join("");
  const fp = NYE.fotos || null;
  const photoSpots = fp ? (fp.spots||[]).map((s,i)=>`<article class="card"><div class="chips"><span class="chip park">${i+1} · ${esc(s.priority)}</span><span class="chip">${esc(s.when)}</span></div><h4>${esc(s.name)}</h4><p class="pnote">📍 ${esc(s.where)}</p><p>${esc(s.ask)}</p><div class="chips link-chips"><a class="chip walk" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.place)}&travelmode=walking" target="_blank" rel="noopener">🚶 Ubicación a pie</a></div></article>`).join("") : "";
  const photoBlock = fp ? `<h3 class="sect">📸 Memory Maker + PhotoPass · verificado 28-dic-2026</h3>
    <div class="intro-card"><h3>${esc(fp.estado)}</h3><p><strong>${esc(fp.detalle)}</strong></p><p>${esc(fp.verificado)}</p><div class="chips link-chips"><a class="chip res" href="${esc(fp.galeria)}" target="_blank" rel="noopener">🖼️ Abrir mis fotos</a><a class="chip res" href="${esc(fp.oficial)}" target="_blank" rel="noopener">📸 Fotografía oficial EPCOT</a><a class="chip res" href="${esc(fp.reglas)}" target="_blank" rel="noopener">❓ Regla de vencimiento</a></div></div>
    <div class="intro-card"><p>${esc(fp.rutaNota)}</p></div><div class="cards">${photoSpots}</div>
    <div class="day-grid"><div class="intro-card"><h4>🎫 Qué presentar · no es tu cédula</h4><ul class="tight">${fp.acceso.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div><div class="intro-card"><h4>⏬ Después de las fotos</h4><ul class="tight">${fp.despues.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div></div>` : "";
  const cenas = NYE.cenas.map(c=>`<article class="card"><h4>${esc(c.name)}</h4>
    <p>${esc(c.v)}</p>
    <div class="chips link-chips">${c.place?`${walkLink(c)}${uberLink(c)}`:""}${c.book?`<a class="chip info-link" href="${esc(c.book)}" target="_blank" rel="noopener" title="Abrir la página oficial del restaurante">📄 Restaurante oficial</a>`:""}</div>
    ${c.place?`<div class="facts"><span>🏠 ${esc(c.place)}</span></div>`:""}
    <div class="facts"><span>💵 ${esc(c.pp)} pp</span><span>👥 ${esc(c.grupo)}</span><span>📅 ${esc(c.res)}</span></div>
    <p class="tip">💡 ${esc(c.note)}</p></article>`).join("");
  const d31 = DIAS.find(x=>x.date==="2026-12-31") || (typeof AVG_DAY!=="undefined"?AVG_DAY:{crowd:8});
  const t2m = k=>{ const p=String(k).split(":"); let h=+p[0]; const m=+(p[1]||0); if(h<4) h+=24; return h*60+m; };
  const nowD = new Date();
  const isNYE = nowD.getFullYear()===2026 && nowD.getMonth()===11 && nowD.getDate()===31;
  const nowM = isNYE ? (nowD.getHours()<4 ? nowD.getHours()*60+nowD.getMinutes()+1440 : nowD.getHours()*60+nowD.getMinutes()) : null;
  const det = NYE.pasosDet || {};
  let curIdx = -1;
  if(nowM!=null) NYE.timeline.forEach((t,i)=>{ if(t2m(t[0])<=nowM) curIdx=i; });
  const din = nowM!=null && nowM < t2m("18:10");
  const lockBanner = `<div class="nye-lock is-confirmed">✅ <strong>2 RESERVAS CONFIRMADAS · NO RESERVAR DE NUEVO</strong><br>La Crêperie 18:10/18:20 · dos mesas de 4 (Ivan #356305081685 · Lina #356305087171) · host stand <strong>17:55</strong>${din?` · ⏱ <strong>${Math.floor((t2m("18:10")-nowM)/60)} h ${String((t2m("18:10")-nowM)%60).padStart(2,"0")} min</strong> para tu cena`:""}</div>`;
  const tl = NYE.timeline.map((t,i)=>{
    const d = det[t[0]]; const tag = i===curIdx ? ` <span class="now-tag">AHORA</span>` : "";
    if(!d) return `<tr class="${i===curIdx?"tl-now":""}"><td class="tl-time">${esc(t[0])}${tag}</td><td>${esc(t[1])}</td></tr>`;
    const hour = d.h!=null ? d.h : t2m(t[0])/60;
    const atr = (d.atr||[]).map(([nm,why])=>{ const a=ACTIVIDADES.find(x=>x.name===nm); const isShow=a&&a.cat.some(c=>/Fuegos|Show|Desfile|Concierto/i.test(c)); const w=a&&!isShow?waitEst(a,d31,hour):null;
      return `<li><strong>${esc(nm)}</strong>${w?` <span class="wait-est">⏱ ~${w.lo}-${w.hi} min</span>`:""}<br><span class="mut small">${esc(why)}</span></li>`; }).join("");
    const dec = (d.dec||[]).map(x=>`<li>${esc(x)}</li>`).join("");
    return `<tr class="nye-row ${i===curIdx?"tl-now":""}" data-nye="${i}" aria-expanded="false"><td class="tl-time">${esc(t[0])}${tag}${d.lock?` <span class="lock-dot">🔒</span>`:""}</td><td>${esc(t[1])}
      <div class="nye-actions">${d.lock?`<span class="chip lock-chip">${esc(d.lock)}</span>`:""}${d.buf?`<span class="chip buf-chip">⏱ ${esc(d.buf)}</span>`:""}<button class="btn-mini" type="button">Recomendaciones ▾</button></div></td></tr>
    <tr class="nye-det" id="nyed${i}" hidden><td colspan="2">${atr?`<h6 class="pro-t">🎢 Mejores atracciones en este tramo</h6><ul class="tight">${atr}</ul>`:""}${dec?`<h6 class="pro-t">🧭 Decisiones en tiempo real</h6><ul class="tight">${dec}</ul>`:""}</td></tr>`;
  }).join("");
  $("#tab-nye").innerHTML = `<div class="intro-card"><h2>🎆 Estrategia Nochevieja · Jue 31 dic en EPCOT (8 personas)</h2><p>${esc(NYE.intro)}</p></div>
    <h3 class="sect">🎯 Plan NYE · actualizado 28-dic-2026</h3><div class="intro-card"><ul class="tight">${NYE.plan.map(p=>`<li>${esc(p)}</li>`).join("")}</ul></div>
    ${photoBlock}
    <h3 class="sect">🍽️ Única cena activa · La Crêperie de Paris</h3><div class="cards">${cenas}</div>
    <h3 class="sect">🪩 Fiestas y música · 19:00–1:00</h3><div class="intro-card"><p>Programación publicada para el 31-dic y archivada en esta guía offline; no se presentan cambios en vivo como si estuvieran confirmados.</p></div><div class="cards">${fiestas}</div>
    <h3 class="sect">🕐 Cronograma del día · interactivo (toca cada fila para las recomendaciones)</h3>${lockBanner}<table class="timeline full nye-tl">${tl}</table>
    <div class="day-grid">
      <div class="intro-card"><h4>🔥 Dónde calentarse (EPCOT)</h4><ul class="tight">${NYE.calor.map(c=>`<li>${esc(c)}</li>`).join("")}</ul></div>
      <div class="intro-card"><h4>🧤 Tips de supervivencia</h4><ul class="tight">${NYE.tips.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></div>
    </div>`;
}

/* ---------- TAB: COMPRAS ---------- */
function renderCompras(){
  const outlets = COMPRAS.map(c=>`<article class="card">
    <h4>${esc(c.name)}</h4>
    <div class="chips"><span class="chip park">${esc(c.zone)}</span><span class="chip">${esc(c.tam)}</span></div>
    <div class="facts"><span>🕐 ${esc(c.horas)}</span><span>🏬 ${esc(c.tiendas)}</span></div>
    <p class="pnote">🔑 ${esc(c.key)}</p><p class="tip">💡 ${esc(c.tip)}</p></article>`).join("");
  const cal = SHOPPING_DIAS.map(d=>`<tr><td>${esc(d.fecha)}</td><td>${esc(d.nivel)}</td><td>${esc(d.nota)}</td></tr>`).join("");
  const dirLink = s => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.dir)}&travelmode=driving`;
  const cercanas = COMPRAS_CERCANAS.map(s=>`<article class="card">
    <div class="card-top"><h4>${esc(s.name)}</h4></div>
    <div class="chips"><span class="chip park">📍 ${esc(s.dist)}</span>${s.tel?`<span class="chip">📞 ${esc(s.tel)}</span>`:""}</div>
    <div class="facts"><span>🏠 ${esc(s.dir)}</span><span>🕐 ${esc(s.horas)}</span></div>
    <p class="pnote">⚠️ ${esc(s.aviso)}</p>
    <p class="tip">💡 ${esc(s.nota)}</p>
    <div class="chips link-chips"><a class="chip walk" href="${dirLink(s)}" target="_blank" rel="noopener" title="Abrir la ruta desde el hotel en Google Maps">🚗 Cómo llegar</a>${s.url?`<a class="chip res" href="${esc(s.url)}" target="_blank" rel="noopener" title="Abrir la página oficial de la cadena">🔗 Oficial</a>`:""}</div>
  </article>`).join("");
  $("#tab-compras").innerHTML = `<div class="intro-card"><h2>🛍️ Compras, outlets y hard discounts</h2>
    <p>El <strong>martes 5 ene</strong> sigue siendo el día elegido para Vineland + International. Las rebajas y el stock son variables; no se muestran como garantizados. Pronóstico 28-dic: 7,8 mm y 21% de probabilidad; los destinos de compras son bajo techo.</p></div>
    <h3 class="sect">📅 Calendario de descuentos duros</h3>
    <table class="mini-table full"><tr><th>Fecha</th><th>Nivel</th><th>Nota</th></tr>${cal}</table>
    <h3 class="sect">🏬 Los 4 destinos</h3><div class="cards">${outlets}</div>
    <h3 class="sect">🛒 Tiendas y servicios más cercanos al hotel</h3>
    <div class="intro-card"><p>Ordenadas por cercanía a <strong>Dockside (7125 Universal Blvd)</strong>. Las distancias son ≈ en coche desde el hotel. Los horarios regulares y festivos se muestran solo cuando hay fuente; lo demás figura como no publicado. <strong>Apple Florida Mall está confirmado ABIERTO el 1-ene 10:00–18:00</strong> (Apple Millenia abre 10:00–19:00). Traslados externos en 2 Uber.</p></div>
    <div class="cards">${cercanas}</div>
    <div class="intro-card"><h4>🎯 Estrategia recomendada (5 ene)</h4><ul class="tight">
      <li>9:30 llegada a Vineland → Disney Character Warehouse PRIMERO (se agota lo mejor).</li>
      <li>Comparar ofertas por tienda en SIMON+/Premium Outlets; no asumir cupones acumulables ni porcentajes fijos.</li>
      <li>13:00 almuerzo proteico barato (Bolay/Chipotle) → 15:00 International Premium Outlets.</li>
      <li>19:00 cena Cafe Mineiro: rodizio ilimitado, premio del día.</li>
      <li>Comparar precio final con historial/otras tiendas; un letrero de “clearance” no prueba que sea una buena oferta.</li>
      <li>Sin auto: 2 Uber al primer outlet y de ahí a I-Drive; I-Drive queda cerca del hotel para una segunda vuelta. NBA en Kia Center es una sustitución opcional de la noche, no una parada adicional.</li>
    </ul></div>`;
}

/* ---------- TAB: MI PLAN ---------- */
function renderMiPlan(){
  const items = [...plan].map(findItem).filter(Boolean);
  const acts = items.filter(i=>ACTIVIDADES.includes(i));
  const foods = items.filter(i=>COMIDA.includes(i));
  const total = items.reduce((s,i)=>s+groupCost(i),0);
  const row = i=>`<li class="plan-row"><span>${esc(i.name)} <em class="pp">(${esc(PARQUES[i.park]||i.zone)})</em></span>
    <span><strong>${money(groupCost(i))}</strong> <button class="btn btn-plan in-plan" data-plan="${i.id}">✖</button></span></li>`;
  $("#tab-miplan").innerHTML = `<div class="intro-card"><h2>⭐ Mi Plan · ${groupSize()} personas</h2>
    <p>Tus selecciones se guardan en este navegador (offline, sin cuenta). Costos estimados para tu grupo configurado arriba.</p></div>
    <h3 class="sect">👥 Personalización por edad</h3>
    <div class="cards">${(typeof PERFILES==="object"&&PERFILES||[]).map(p=>`<article class="card perfil-card"><h4>${esc(p.ic)} ${esc(p.t)}</h4><div class="chips"><span class="chip">${esc(p.dias)}</span></div><ul class="tight">${(p.pts||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ul></article>`).join("")}</div>
    ${items.length===0?`<div class="intro-card"><p>Aún no has agregado nada. Ve a 🎢 Actividades o 🍗 Comida y marca ⭐ Mi Plan.</p></div>`:""}
    ${acts.length?`<h3 class="sect">🎢 Actividades (${acts.length})</h3><ul class="plan-list">${acts.map(row).join("")}</ul>`:""}
    ${foods.length?`<h3 class="sect">🍗 Comida (${foods.length})</h3><ul class="plan-list">${foods.map(row).join("")}</ul>`:""}
    ${items.length?`<div class="total-bar">Total estimado de tu selección: <strong>${money(total)}</strong> · ~${money(total/Math.max(1,groupSize()))} por persona
      <button class="btn btn-ghost" id="btn-clear-plan">🗑️ Vaciar plan</button>
      <button class="btn" onclick="window.print()">🖨️ Imprimir</button></div>`:""}`;
  const clr = $("#btn-clear-plan");
  if(clr) clr.addEventListener("click", ()=>{ if(confirm("¿Vaciar todo el plan?")){ plan.clear(); saveState(); updateBadge(); renderMiPlan(); }});
}

/* ---------- TAB: PREPARACIÓN (vencimientos + checklist + mapas) ---------- */
let checks = {};
try{ const c = JSON.parse(localStorage.getItem("orlando2027check")||"{}"); if(c&&typeof c==="object"&&!Array.isArray(c)) checks = c; }catch(e){}
function renderPrep(){
  const today = new Date(); today.setHours(0,0,0,0);
  const venc = VENCIMIENTOS.map(v=>{
    const d = Math.round((new Date(v.f+"T12:00:00")-today)/86400000);
    const cls = d<0?"v-past":d===0?"v-today":d<=14?"v-soon":"";
    const when = d<0?`hace ${-d} días`:d===0?"¡HOY!":`en ${d} días`;
    return `<tr class="${cls}"><td class="tl-time">${esc(v.f)}</td><td>${esc(v.label)}</td><td class="v-when">${when}</td></tr>`;
  }).join("");
  let total=0, done=0;
  const secs = PREVIAJE.map(s=>{
    const items = s.items.map(it=>{
      total++; const on = !!checks[it.id]; if(on) done++;
      return `<label class="chk-row ${on?"done":""}"><input type="checkbox" data-chk="${it.id}" ${on?"checked":""}>
        <span class="chk-t">${esc(it.t)}</span>${it.w?`<span class="chk-when">${esc(it.w)}</span>`:""}</label>`;
    }).join("");
    const dn = s.items.filter(i=>checks[i.id]).length;
    return `<h3 class="sect">${esc(s.sec)} <span class="sec-progress">${dn}/${s.items.length}</span></h3>${items}`;
  }).join("");
  const mapas = MAPAS.map(m=>`<article class="card"><h4>🗺️ ${esc(m.name)}</h4><p class="muted">${esc(m.note)}</p>
    <p><a href="${esc(m.url)}" target="_blank" rel="noopener">Abrir mapas oficiales ↗</a></p></article>`).join("");
  $("#tab-prep").innerHTML = `<div class="intro-card"><h2>📋 Preparación del viaje</h2>
    <p>Las reservas distinguen <strong>✅ hecho</strong> de <strong>⚠️ pendiente familiar</strong>. El resto son documentos y equipaje; las comprobaciones editoriales ya realizadas no aparecen como tareas. Progreso: <strong>${done}/${total}</strong>. Los checkboxes se guardan en este navegador.</p></div>
    <h3 class="sect">⏳ Vencimientos en orden cronológico</h3><table class="timeline full">${venc}</table>
    ${secs}
    <h3 class="sect">🗺️ Mapas oficiales (descargar el PDF y guardarlo offline en el teléfono)</h3><div class="cards">${mapas}</div>
    <button class="btn btn-ghost" id="btn-reset-check">↺ Reiniciar checklist</button>`;
  $("#tab-prep").querySelectorAll("[data-chk]").forEach(c=>c.addEventListener("change",()=>{
    if(c.checked) checks[c.dataset.chk] = true; else delete checks[c.dataset.chk];
    localStorage.setItem("orlando2027check", JSON.stringify(checks)); renderPrep();
  }));
  const rst = $("#btn-reset-check");
  if(rst) rst.addEventListener("click",()=>{ if(confirm("¿Reiniciar todo el checklist?")){ checks={}; localStorage.setItem("orlando2027check","{}"); renderPrep(); }});
}

/* ---------- TAB: PRESUPUESTO (totalizador editable) ---------- */
let budget = {};
try{ const b = JSON.parse(localStorage.getItem("orlando2027budget")||"{}"); if(b&&typeof b==="object"&&!Array.isArray(b)) budget = b; }catch(e){}
/* v7: programas de ahorro activados (suscripciones, apps de fidelidad, bundles) */
let saves = {};
try{ const s = JSON.parse(localStorage.getItem("orlando2027save")||"{}"); if(s&&typeof s==="object"&&!Array.isArray(s)) saves = s; }catch(e){}
const validSaveIds = new Set(AHORRO.flatMap(s=>s.items.map(it=>it.id)));
saves = Object.fromEntries(Object.entries(saves).filter(([id])=>validSaveIds.has(id)));
localStorage.setItem("orlando2027save",JSON.stringify(saves));
function renderPresupuesto(){
  let total = 0;
  const secs = PRESUPUESTO.map(s=>{
    const rows = s.items.map(it=>{
      const v = budget[it.id]; const amt = (typeof v==="number" && isFinite(v)) ? v : it.amt; total += amt;
      return `<div class="bud-row"><div><strong>${esc(it.label)}</strong><div class="bud-note">${esc(it.note)}</div></div>
        <input type="number" min="0" step="10" data-bud="${it.id}" value="${amt}"></div>`;
    }).join("");
    return `<h3 class="sect">${esc(s.sec)}</h3>${rows}`;
  }).join("");
  const svN = AHORRO.reduce((n,s)=>n+s.items.length,0);
  let pot = 0, act = 0, cnt = 0;
  const svSecs = AHORRO.map(s=>{
    const cards = s.items.map(it=>{
      pot += it.save;
      if(saves[it.id]){ act += it.save; cnt++; }
      return `<article class="card"><div class="card-top"><h4>${esc(it.prog)}</h4>
        <label class="save-toggle"><input type="checkbox" data-save="${it.id}" ${saves[it.id]?"checked":""}> Activado</label></div>
        <div class="chips"><span class="chip">${esc(it.costo)}</span>${it.save>0?`<span class="chip hype">💰 Ahorra ~$${it.save}</span>`:it.included?`<span class="chip">✅ Incluido</span>`:`<span class="chip">🔎 No descontado</span>`}</div>
        <p class="pnote">${esc(it.d)}</p>
        ${it.url?`<div class="chips link-chips"><a class="chip res" href="${esc(it.url)}" target="_blank" rel="noopener" title="Abrir el registro oficial">🔗 Registrarse</a></div>`:""}
      </article>`;
    }).join("");
    return `<h3 class="sect">${esc(s.sec)}</h3><div class="cards">${cards}</div>`;
  }).join("");
  $("#tab-presupuesto").innerHTML = `<div class="intro-card"><h2>💰 Presupuesto total del viaje</h2>
    <p>Estimaciones EDITABLES para ${groupSize()} personas (montos = total del grupo; no incluye vuelos ni hotel salvo que los agregues). Todo se guarda en este navegador: ajusta a los precios reales a medida que reserves.</p></div>
    ${secs}
    <h3 class="sect">🏷️ Promociones y beneficios · verificados 27-dic</h3>
    <div class="intro-card"><p>Las ofertas incompatibles con el plan se identifican, pero no se venden como ahorro. <strong>Ningún descuento se resta del presupuesto sin confirmación aplicada.</strong> Marca <strong>Activado</strong> solo cuando tengas la tarifa o beneficio confirmado. ${pot>0?`Ahorro confirmable registrado: <strong>~${money(pot)}</strong>; activado: <strong>~${money(act)}</strong>.`:`Ahorro pendiente de cotización: <strong>no calculado ni descontado</strong>.`} (${cnt}/${svN} activados).</p></div>
    ${svSecs}
    <div class="total-bar">Total estimado del viaje: <strong>${money(total)}</strong> · ~${money(total/Math.max(1,groupSize()))} por persona${act?` · con el ahorro activado: <strong>≈ ${money(Math.max(0,total-act))}</strong>`:""}
      <button class="btn btn-ghost" id="btn-reset-budget">↺ Restablecer estimaciones</button>
      <button class="btn" onclick="window.print()">🖨️ Imprimir</button></div>`;
  $("#tab-presupuesto").querySelectorAll("[data-bud]").forEach(inp=>inp.addEventListener("change",()=>{
    const v = +inp.value; if(isFinite(v)&&v>=0) budget[inp.dataset.bud] = v; else delete budget[inp.dataset.bud];
    localStorage.setItem("orlando2027budget", JSON.stringify(budget)); renderPresupuesto();
  }));
  $("#tab-presupuesto").querySelectorAll("[data-save]").forEach(c=>c.addEventListener("change",()=>{
    if(c.checked) saves[c.dataset.save] = true; else delete saves[c.dataset.save];
    localStorage.setItem("orlando2027save", JSON.stringify(saves)); renderPresupuesto();
  }));
  const rb = $("#btn-reset-budget");
  if(rb) rb.addEventListener("click",()=>{ if(confirm("¿Restablecer todas las estimaciones?")){ budget={}; saves={}; localStorage.setItem("orlando2027budget","{}"); localStorage.setItem("orlando2027save","{}"); renderPresupuesto(); }});
}

/* ---------- v9: PERFIL · elegibilidad por estatura/edad + modelo de esperas (fusión Disney/Universal/TouringPlans) ---------- */
function parseCm(r){ const m=/(\d+)\s*cm/i.exec(r||""); return m?+m[1]:null; }
function eligibility(a){
  const total = groupSize(), cm = parseCm(a.restr);
  let ok10=true, ok3=true, why="";
  if(cm!=null){
    if((group.h10||0)<cm){ ok10=false; why="estatura mín. "+cm+" cm"; }
    if(group.kids3>0 && (group.h3||0)<cm){ ok3=false; if(!why) why="estatura mín. "+cm+" cm"; }
  }
  if(a.minAge>0 && (group.ageYoung||0)<a.minAge){
    ok10=false; ok3=false; why = why? why+" · ":""; why += "edad mín. "+a.minAge+" años";
  }
  const n = group.adults + (ok10?group.kids10:0) + (ok3?group.kids3:0);
  return {n:Math.min(n,total), total, why, cm};
}
function eligChip(a){
  const e=eligibility(a); if(!e.total) return "";
  const cls = e.n>=e.total ? "elig-ok" : (e.n===0 ? "elig-no" : "elig-warn");
  const tip = e.n>=e.total ? ("Todo el grupo cumple"+(e.why?" ("+e.why+")":"")) : (e.why||"restricción del grupo");
  return `<span class="elig ${cls}" title="${esc(tip)}">👥 ${e.n}/${e.total} pueden</span>`;
}
function eligNote(a){
  const e=eligibility(a); if(!e.total || e.n>=e.total) return "";
  if(e.n===0) return `<p class="elig-off">🚫 Ninguno del grupo cumple${e.why?": "+esc(e.why):""} — revisa el plan B de esta atracción.</p>`;
  return `<p class="elig-off">🔄 ${e.total-e.n} del grupo no cumple${e.why?" ("+esc(e.why)+")":""}: usa <strong>Rider Switch</strong> (Disney) / <strong>Child Switch</strong> (Universal) — el grupo entra, una persona se queda con quien no puede y después suben sin rehacer la fila.</p>`;
}
function round5(n){ return Math.max(5, Math.round(n/5)*5); }
function occAt(day, hour){
  const est = day && day.estrategias;
  const st = est && (est[strat] || est.garantiza);
  if(st && st.pasos){
    for(let i=0;i<st.pasos.length;i++){
      const parts = String(st.pasos[i].h).split("-");
      const m1 = /^(\d{1,2}):(\d{2})/.exec(parts[0]||"");
      const ini = m1? +m1[1] : 8;
      const m2 = /^(\d{1,2}):(\d{2})/.exec((parts[1]||"").trim());
      const fin = m2? +m2[1] : 24;
      if(hour>=ini && hour<fin) return st.pasos[i].occ;
    }
  }
  if(day && day.ocupacion) return day.ocupacion.pct;
  return 60;
}
function waitBase(a){
  if(a.thrill<=2 && a.cat.some(c=>/show|teatro|calle|animales/i.test(c))) return 10;
  return [0,6,12,25,36,50][a.thrill] || 20;
}
function waitEst(a, day, hour){
  const crowdF = 0.6 + 0.07*((day && day.crowd) || 7);
  const hourF = 0.55 + occAt(day, hour==null?13:hour)/110;
  const mid = round5(Math.min(90, Math.max(5, waitBase(a)*crowdF*hourF)));
  return {mid, lo:Math.max(5, mid-10), hi:Math.min(120, mid+10)};
}
const AVG_DAY = {crowd:7, ocupacion:{pct:75}};
function waitRangePeak(a){ const w = waitEst(a, AVG_DAY, 13); return w.lo+"-"+w.hi; }
function availableOn(x,date){ return (!x.validFrom || date>=x.validFrom) && (!x.validTo || date<=x.validTo); }
function showTimes(s){ const out=[], re=/(\d{1,2}):(\d{2})/g; let m; const t=String(s.times||""); while((m=re.exec(t))) out.push(+m[1]+(+m[2])/60); return out; }
function mealAdvice(h){
  let lunch, dinner;
  if(h<11){ lunch="⏰ Ideal 11:00-12:00 — antes del pico 12:00-14:00"; dinner="⏰ Ideal 17:30-18:30 antes del pico 18:00-20:00"; }
  else if(h<14){ lunch = h<12 ? "⚡ Ya: llega antes de 13:00 o espera a 14:00+ (pico 12-14)" : "⚡ Pico en curso: si hay fila, come a las 14:00+ o cambia de punto"; dinner="⏰ Ideal 17:30-18:30"; }
  else if(h<17){ lunch="✅ Pico pasado: almorza tranquilo ahora"; dinner="⏰ Ideal 17:30-18:30"; }
  else if(h<20){ lunch="✅ Ya pasó"; dinner = h<19 ? "⚡ Cena en pico: llega antes de 19:00 o después de 20:00" : "⚡ Última tanda: si lleno, cena tras 20:30"; }
  else { lunch="✅ Ya pasó"; dinner="🌙 Última hora: cenas tardías, CityWalk o comida del hotel"; }
  return {lunch, dinner};
}
function ccStripHTML(){
  const chips = DIAS.map(d=>{
    const pct = d.ocupacion ? d.ocupacion.pct : null;
    const cls = d.crowd>=9 ? "c-hi" : d.crowd>=7 ? "c-md" : "c-lo";
    return `<button class="cc-chip ${cls} ${d.date===HOY_ISO?"is-hoy":""}" data-ccday="${d.date}" title="${esc(d.label)} · multitud ${d.crowd}/10${pct!=null?" · ocupación "+pct+"%":""}"><b>${esc(d.label)}</b><i>${d.crowd}/10</i>${pct!=null?`<u>${pct}%</u>`:""}</button>`;
  }).join("");
  return `<div class="cc-strip" role="group" aria-label="Calendario de afluencia del viaje"><span class="cc-label">📊 Afluencia</span>${chips}<span class="cc-hint">toca un día para abrirlo ↓</span></div>`;
}
/* ---------- v9: estado del tablero "Ahora" ---------- */
let nowDay = null, nowHour = null;
function defaultNowDay(){
  if(HOY_ISO>=VIAJE.inicio && HOY_ISO<=VIAJE.fin) return HOY_ISO;
  const d = DIAS.find(x=>x.date>HOY_ISO);
  return d ? d.date : DIAS[DIAS.length-1].date;
}
function defaultNowHour(){
  if(HOY_ISO>=VIAJE.inicio && HOY_ISO<=VIAJE.fin){ const hh=new Date().getHours(); return Math.min(23,Math.max(7,hh)); }
  return 10;
}
function chosenOption(d){
  const ri = d.options.findIndex(o=>o.reco);
  const i = (typeof alts[d.date]==="number" && d.options[alts[d.date]]) ? alts[d.date] : ri;
  return d.options[i] || d.options[0];
}
function dayParks(d){ const o = chosenOption(d); return (o && o.parks) || d.parks || []; }
/* v12.0 · La hora seleccionada se convierte en una etapa clara, sin presentar esperas como datos en vivo. */
function strategyMomentHTML(d,h){
  if(!d.estrategias) return "";
  const stg=d.estrategias[strat]||d.estrategias.garantiza;
  if(!stg||!stg.pasos||!stg.pasos.length) return "";
  const startOf=w=>{const m=/^(\d{1,2}):(\d{2})/.exec(w.h||"");return m?(+m[1])*60+(+m[2]):0;};
  const endOf=w=>{const m=/-\s*(\d{1,2}):(\d{2})/.exec(w.h||"");return m?(+m[1])*60+(+m[2]):1440;};
  const steps=stg.pasos.slice().sort((a,b)=>startOf(a)-startOf(b));
  const mins=h*60;
  let idx=steps.findIndex(w=>mins>=startOf(w)&&mins<endOf(w));
  let state="🧭 AHORA · ETAPA";
  if(idx<0){
    idx=steps.findIndex(w=>startOf(w)>mins);
    state="⏭️ SIGUIENTE · ETAPA";
    if(idx<0){idx=steps.length-1;state="🌙 ÚLTIMA ETAPA DEL PLAN";}
  }
  const w=steps[idx];
  return `<section class="now-next" aria-live="polite"><div class="now-next-head"><span class="now-next-icon" aria-hidden="true">${state.startsWith("🌙")?"🌙":"🧭"}</span><div><span class="now-next-kicker">${state} ${idx+1} DE ${steps.length}</span><h3>⏱️ ${esc(w.h)}</h3></div><span class="win-occ ${w.occ>=80?"occ-hi":w.occ>=65?"occ-mid":"occ-lo"}">📊 ${w.occ}% estimado</span></div>
    <ol class="now-next-actions">${w.items.map(it=>`<li><span aria-hidden="true">${actionIcon(it)}</span><span>${esc(it)}</span></li>`).join("")}</ol></section>`;
}
function renderNowBody(){
  const el = $("#now-body"); if(!el) return;
  const d = DIAS.find(x=>x.date===nowDay) || DIAS[0];
  const parks = dayParks(d), opt = chosenOption(d), h = nowHour;
  const occ = d.ocupacion ? `<span class="now-occ ${d.ocupacion.pct>=80?"occ-hi":d.ocupacion.pct>=65?"occ-mid":"occ-lo"}">📊 ${d.ocupacion.pct}% ocupación (${esc(d.ocupacion.rango)})</span>` : "";
  const hoursRows = parks.filter(p=>d.hours && d.hours[p]).map(p=>`<tr><td>${esc(PARQUES[p]||p)}</td><td>${esc(d.hours[p])}</td></tr>`).join("");
  const dayCard = `<div class="now-card now-daycard"><h4>${esc(d.label)} · ${esc(d.theme)}</h4>
    <div class="now-chips">${crowdDots(d.crowd)}${occ}${d.weather?`<span class="chip">🌡️ ${d.weather.hi}°/${d.weather.lo}° · 🌧️ ${d.weather.prob}%</span>`:""}</div>
    ${hoursRows?`<table class="mini-table">${hoursRows}</table>`:`<p class="muted small">Día sin parque${parks.length?": "+esc(parks.map(p=>PARQUES[p]||p).join(" · ")):" — logística / día libre"}</p>`}
    ${d.transport?`<p class="muted small">🚌 ${esc(d.transport)}</p>`:""}</div>`;
  const planCard = `<div class="now-card"><h4>🧾 Plan elegido · ${esc(opt.title)}</h4>
    <ol class="now-steps">${(opt.steps||[]).map(s=>`<li><span class="step-type-icon" aria-hidden="true">${actionIcon(s)}</span> ${esc(s)}</li>`).join("")}</ol>
    <a href="#" data-tabgo="itinerario">✏️ Comparar los planes del día</a></div>`;
  const closed = a => /CERRAD/i.test(a.note||"") || a.best==="—";
  const board = parks.length ? ACTIVIDADES.filter(a=>parks.indexOf(a.park)>=0 && availableOn(a,d.date) && !closed(a)).map(a=>({a,w:waitEst(a,d,h)})).sort((x,y)=>x.w.mid-y.w.mid) : [];
  const top = board.slice(0,12);
  const rows = top.map(o=>`<div class="now-row">
      <div class="now-row-t"><strong>${esc(o.a.name)}</strong> <span class="chip park">${esc(PARQUES[o.a.park]||o.a.park)}</span></div>
      <span class="now-wait ${o.w.mid>=50?"w-hi":o.w.mid>=30?"w-md":"w-lo"}">⏱️ ${o.w.lo}-${o.w.hi} min</span>${eligChip(o.a)}${planBtn(o.a.id)}</div>`).join("");
  const ridesBox = parks.length ? `<div class="now-card now-wide"><h4>🎢 Ahora mismo · esperas estimadas a las ${String(h).padStart(2,"0")}:00</h4>
    <p class="muted small">Ordenado de MENOR a MAYOR fila estimada: sube lo barato ahora y deja los headliners para su franja baja. Modelo offline (emoción × afluencia del día × hora); <strong>no son esperas en vivo</strong> y no se presentan como tales.</p>
    ${rows || `<p class="muted">Sin atracciones registradas para los parques de hoy.</p>`}
    ${board.length>top.length?`<a href="#" data-tabgo="actividades">Ver las ${board.length} atracciones del día con filtros →</a>`:""}</div>` : "";
  const showList = SHOWS.filter(s=>parks.indexOf(s.park)>=0 && availableOn(s,d.date));
  const upcoming=[], rolling=[];
  showList.forEach(s=>{ const t=showTimes(s);
    if(!t.length){ rolling.push(s); return; }
    const nx=t.filter(x=>x>=h).sort((a,b)=>a-b)[0];
    if(nx!=null) upcoming.push({s,nx});
  });
  upcoming.sort((a,b)=>a.nx-b.nx);
  const showRows = upcoming.slice(0,6).map(o=>{
    const hh=Math.floor(o.nx), mm=Math.round((o.nx-hh)*60), en=Math.round((o.nx-h)*60);
    return `<li>🕐 <strong>${hh}:${String(mm).padStart(2,"0")}</strong> · ${esc(o.s.name)} <span class="mut">en ~${en} min · llegar ${esc(o.s.arrive)} · ${esc(o.s.seat)}</span>${walkLink(o.s)}</li>`;
  }).join("");
  const showsBox = showList.length ? `<div class="now-card"><h4>🎭 Próximos shows</h4>
    ${showRows?`<ul class="tight">${showRows}</ul>`:`<p class="muted small">No hay más funciones con hora publicada en esta guía después de las ${String(h).padStart(2,"0")}:00. Las funciones variables aparecen abajo como continuas.</p>`}
    ${rolling.length?`<p class="muted small">🔁 Continuo/día completo: ${esc(rolling.slice(0,5).map(s=>s.name).join(" · "))}${rolling.length>5?"…":""}</p>`:""}</div>` : "";
  const ids = (typeof COMIDA_DIA==="object" && COMIDA_DIA[d.date]) || [];
  const food = ids.map(id=>COMIDA.find(r=>r.id===id)).filter(Boolean).slice(0,5);
  const adv = mealAdvice(h);
  const foodRows = food.map(r=>`<li>${SERVICE_ICON[r.service]||"🍴"} <strong>${esc(r.name)}</strong> ${reservationStatusHTML(r,true)} <span class="mut">${esc(parkChip(r))} · 👥 ${money(groupCost(r))} grupo · 🥩 ${r.protein}/5${r.famoso?` · ⭐ ${esc(r.famoso)}`:""}</span> ${walkLink(r)}${uberLink(r)}${resLink(r)}${menuLink(r)}</li>`).join("");
  const foodBox = `<div class="now-card"><h4>🍽️ Comida · cuándo llegar</h4>
    <p class="now-meal"><strong>Almuerzo:</strong> ${esc(adv.lunch)}<br><strong>Cena:</strong> ${esc(adv.dinner)}</p>
    ${foodRows?`<ul class="tight">${foodRows}</ul>`:`<p class="muted small">Sin recomendación de comida para hoy — mira la pestaña 🍗 Comida.</p>`}</div>`;
  const today = new Date(); today.setHours(0,0,0,0);
  const venc = VENCIMIENTOS.map(v=>({v, dd:Math.round((new Date(v.f+"T12:00:00")-today)/86400000)}))
    .filter(x=>x.dd>=0).sort((a,b)=>a.dd-b.dd).slice(0,3)
    .map(x=>`<li class="${x.dd===0?"v-today":x.dd<=14?"v-soon":""}">${x.dd===0?"🔥 ¡HOY!":`⏳ en ${x.dd} día${x.dd===1?"":"s"}`} · ${esc(x.v.label)} <span class="mut">(${esc(x.v.f)})</span></li>`).join("");
  const alertsBox = `<div class="now-card"><h4>⚠️ Alertas del día</h4>
    ${((d.warnings||[]).slice(0,4).map(w=>`<p class="tip">⚠️ ${esc(w)}</p>`).join("")) || `<p class="muted small">Sin alertas especiales.</p>`}
    ${(d.events||[]).slice(0,3).map(e=>`<p class="muted small">📌 ${esc(e)}</p>`).join("")}
    <h5>📋 Preparación</h5><ul class="tight">${venc || `<li class="mut">Sin vencimientos próximos</li>`}<li><a href="#" data-tabgo="prep">Ver checklist completo 📋</a></li></ul></div>`;
  const cityToday=EVENTOS_ORLANDO.filter(e=>e.date===d.date);
  const cityBox=cityToday.length?`<section class="now-city-events"><h3 class="sect">🌟 Evento de Orlando para hoy</h3><div class="cards">${cityToday.map(cityEventCard).join("")}</div></section>`:"";
  el.innerHTML = `<div class="now-grid">${dayCard}${planCard}</div>${strategyMomentHTML(d,h)}${cityBox}${ridesBox}<div class="now-grid">${showsBox}${foodBox}${alertsBox}</div>
    <p class="now-foot">🧭 Esperas y ocupación = estimaciones históricas offline; no son datos en vivo. Los horarios marcados como oficiales tienen fecha de consulta. Fuentes: <a href="https://disneyworld.disney.go.com/" target="_blank" rel="noopener">Disney ↗</a> y <a href="https://www.universalorlando.com/" target="_blank" rel="noopener">Universal ↗</a>.</p>`;
}
/* ---------- arranque ---------- */
function renderAhora(){
  if(!nowDay || !DIAS.some(d=>d.date===nowDay)) nowDay = defaultNowDay();
  if(nowHour==null) nowHour = defaultNowHour();
  const chips = DIAS.map(d=>`<button class="now-daychip ${d.date===nowDay?"on":""} now-c${d.crowd>=9?"hi":d.crowd>=7?"md":"lo"}" data-nowday="${d.date}">${esc(d.label)}<i>${d.crowd}/10</i></button>`).join("");
  const inTrip = HOY_ISO>=VIAJE.inicio && HOY_ISO<=VIAJE.fin;
  $("#tab-ahora").innerHTML = `<div class="intro-card"><h2>📍 Ahora — el día, hora por hora</h2>
    <p>Tu tablero familiar: <strong>siguiente etapa, esperas estimadas, próximos shows, reservas y cuándo comer</strong> — 100% offline${inTrip?"":" · en modo previsualización (el viaje aún no empieza)"}. Elige día y hora; los símbolos y colores tienen siempre el mismo significado.</p>${visualLegendHTML()}</div>
    <div class="now-controls"><div class="now-days">${chips}</div>
      <div class="now-hour"><label for="now-hour">🕐 Hora: <output id="now-hour-out">${String(nowHour).padStart(2,"0")}:00</output></label>
        <input type="range" id="now-hour" min="7" max="23" step="1" value="${nowHour}" aria-label="Hora del día"></div></div>
    <div id="now-body"></div>`;
  const sl = $("#now-hour");
  if(sl && typeof sl.addEventListener==="function") sl.addEventListener("input", e=>{
    nowHour = +e.target.value||10;
    const out = $("#now-hour-out"); if(out) out.textContent = String(nowHour).padStart(2,"0")+":00";
    renderNowBody();
  });
  renderNowBody();
}
function renderAll(){
  $("#group-total").textContent = `= ${groupSize()} personas (${group.adults+group.kids10} pagan tarifa adulta)`;
  renderAhora(); renderHotel(); renderItinerario(); renderActividades(); renderComida(); renderSnacks(); renderShows();
  renderNYE(); renderCompras(); renderInfo(); renderMiPlan(); renderPrep(); renderPresupuesto(); renderCountdown(); updateBadge();
}
$("#btn-print").addEventListener("click", ()=>window.print());
initTabs(); initGroup(); renderAll();


