const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/game-CJDdOP3p.js","assets/CanvasPool-CX_31KdX.js","assets/art-3n1IXAYP.js","assets/savedialog-CQNxrMxD.js","assets/canvasUtils-x2ND1UXV.js","assets/RenderTargetSystem-OSz9OCjs.js","assets/getTextureBatchBindGroup-eI8ZguMn.js","assets/BufferResource-24JE7Q3c.js","assets/slots-DxW_Ub1p.js"])))=>i.map(i=>d[i]);
import{At as e,B as t,Bt as n,C as r,Et as i,F as a,Ft as o,Ht as s,I as c,It as l,Lt as u,M as d,Mt as f,Nt as p,O as m,Rt as h,S as g,T as _,Ut as v,Vt as y,Wt as ee,X as te,Z as ne,c as re,ct as ie,d as ae,f as b,h as x,jt as S,kt as oe,lt as se,n as C,q as ce,r as w,t as le,u as T,v as ue,x as de}from"./art-3n1IXAYP.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var E=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`;function fe(e){let t=y(),n=t.music;e.innerHTML=`
    <main class="jukebox">
      <div class="jb-top"><a class="btn btn-small" href="#" aria-label="Back to the title">‹ Back</a><h1>Jukebox</h1></div>
      <p class="tagline">Every tune in the Battle of Wellon</p>
      <p class="tagline" id="jb-summary"></p>
      <ul class="tracks">
        ${s.map(e=>`<li><button class="btn track" data-mood="${e.mood}" ${v(e.mood)?``:`disabled`}><span class="track-title">${e.title}${v(e.mood)?``:` · not recorded yet`}</span><span class="track-status" data-status="${e.mood}"></span><span class="track-where">${e.where}</span></button></li>`).join(``)}
      </ul>
      <div class="player">
        <div class="now" id="jb-now">Pick a track to begin</div>
        <input type="range" id="jb-seek" min="0" max="1" step="0.01" value="0" disabled aria-label="Seek" />
        <div class="times"><span id="jb-time">0:00</span><span id="jb-dur">0:00</span></div>
        <div class="controls">
          <button class="btn btn-small" id="jb-prev" aria-label="Previous track">Prev</button>
          <button class="btn btn-small" id="jb-play" disabled>Pause</button>
          <button class="btn btn-small" id="jb-next" aria-label="Next track">Next</button>
        </div>
        <label class="vol">Volume <input type="range" id="jb-vol" min="0" max="1" step="0.05" value="${t.settings.music}" /></label>
      </div>
      <a class="btn btn-secondary" href="#">Back</a>
    </main>`;let r=t=>e.querySelector(`#${t}`),i=r(`jb-now`),a=r(`jb-seek`),o=r(`jb-time`),c=r(`jb-dur`),l=r(`jb-play`),u=!1,d=e=>{t.unlock(),n.setMood(e,!0),n.setPaused(!1),p()},f=e=>{let t=s.length,r=s.findIndex(e=>e.mood===n.current);for(let n=0;n<t;n++)if(r=r<0?e>0?0:t-1:(r+e+t)%t,v(s[r].mood)){d(s[r].mood);return}};function p(){let t=s.find(e=>e.mood===n.current);for(let t of e.querySelectorAll(`.track`))t.classList.toggle(`active`,t.dataset.mood===n.current);let r=n.position(),d=!!r&&r.duration>0&&r.time>=r.duration-.05;i.textContent=t?`${n.isPaused()?d?`Finished`:`Paused`:`Now playing`}: ${t.title}`:`Pick a track to begin`,l.disabled=!t,a.disabled=!t,l.textContent=n.isPaused()?`Play`:`Pause`;let f=n.position();f&&f.duration>0&&(c.textContent=E(f.duration),u||(a.max=String(f.duration),a.value=String(f.time),o.textContent=E(f.time)))}e.querySelectorAll(`.track`).forEach(e=>e.addEventListener(`click`,()=>d(e.dataset.mood))),r(`jb-prev`).addEventListener(`click`,()=>f(-1)),r(`jb-next`).addEventListener(`click`,()=>f(1)),l.addEventListener(`click`,()=>{t.unlock(),n.setPaused(!n.isPaused()),p()}),a.addEventListener(`input`,()=>{u=!0,o.textContent=E(Number(a.value))}),a.addEventListener(`change`,()=>{n.seek(Number(a.value)),u=!1}),r(`jb-vol`).addEventListener(`input`,e=>t.setVolume(`music`,Number(e.target.value)));let m=[],h=s.filter(e=>v(e.mood)),g=0,_=()=>{r(`jb-summary`).textContent=`${h.length} of ${s.length} recorded${g?` · ${g} would not load`:``}`};_();for(let t of h){let n=new Audio;n.preload=`metadata`;let r=e.querySelector(`[data-status="${t.mood}"]`);n.addEventListener(`loadedmetadata`,()=>{r&&(r.textContent=` ✓ ${E(n.duration)}`)}),n.addEventListener(`error`,()=>{g++,r&&(r.textContent=` ⚠ file will not play (error ${n.error?.code??`?`}): re-export it as a plain MP3`,r.classList.add(`bad`)),_()}),n.src=ee(t.mood),m.push(n)}n.setMood(`off`,!0),t.armUnlock();let te=window.setInterval(p,250);return()=>{window.clearInterval(te);for(let e of m)e.removeAttribute(`src`),e.load()}}var pe=[{id:`all`,name:`Show everything`,description:`Every drop is picked up.`},{id:`leveling`,name:`Leveling`,description:`Normal items are salvaged on contact once you reach level 8; Magic from level 25.`},{id:`endgame`,name:`Endgame`,description:`Normal and Magic items are salvaged on contact. Rares and uniques only.`},{id:`upgrades`,name:`Upgrades only`,description:`Only uniques and items that beat what you wear are picked up; the rest are salvaged on contact.`}];function me(e,t,n){return e===`upgrades`?t===`normal`||t===`magic`:t===`rare`||t===`unique`||e===`all`?!1:e===`endgame`?!0:t===`normal`?n>=8:n>=25}function he(e,t,n){return me(e,t.rarity,n)}var ge={vanguard:`str`,hunter:`dex`,arcanist:`int`},_e=new Map;function ve(e){return _e.get(e)??ge[e]??`str`}function ye(e,t){_e.set(e,t)}var be=[[`DPS`,e=>e.dps,``,1],[`Life`,e=>e.life,``,0],[`Mana`,e=>e.mana,``,0],[`Ward`,e=>e.ward,``,0],[`Armour`,e=>e.armour,``,0],[`Evasion`,e=>e.evasion,``,0],[`Block`,e=>e.block,`%`,0],[`Fire res`,e=>e.resistances.fire,`%`,0],[`Cold res`,e=>e.resistances.cold,`%`,0],[`Lightning res`,e=>e.resistances.lightning,`%`,0],[`Chaos res`,e=>e.resistances.chaos,`%`,0],[`Str`,e=>e.attributes.str,``,0],[`Dex`,e=>e.attributes.dex,``,0],[`Int`,e=>e.attributes.int,``,0],[`Crit chance`,e=>e.critChance,`%`,1],[`Spell damage`,e=>e.spellDamagePct,`%`,0],[`Move speed`,e=>e.movementSpeed,`%`,0],[`Item rarity`,e=>e.itemRarity,`%`,0],[`Life regen`,e=>e.lifeRegen,`/s`,1]],D=4;function xe(e,t){let n=[];for(let[r,i,a,o]of be){let s=Number(i(e).toFixed(o)),c=Number(i(t).toFixed(o));c!==s&&n.push({label:r,before:s,after:c,unit:a,decimals:o})}return n}function Se(e,t){let n=[];for(let[r,i,a,o]of be){let s=Number((i(t)-i(e)).toFixed(o));s!==0&&n.push(`${r} ${s>0?`+`:`−`}${Math.abs(s).toFixed(o)}${a}`)}return n.length===0?`no change to your stats`:n.length<=D?n.join(`, `):`${n.slice(0,D).join(`, `)} and ${n.length-D} more`}var O=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),Ce=8,we=(e,t,n)=>`${e.toFixed(t)}${n}`;function Te(e){let t=e.after>e.before,n=Math.max(Math.abs(e.before),Math.abs(e.after),1e-9),r=Math.min(Math.abs(e.before),Math.abs(e.after))/n*100,i=100-r,a=e.after-e.before;return`<div class="gd-row ${t?`up`:`down`}" title="${O(e.label)}: ${we(e.before,e.decimals,e.unit)} → ${we(e.after,e.decimals,e.unit)}">
    <span class="gd-label">${O(e.label)}</span>
    <span class="gd-delta">${t?`▲`:`▼`}${t?`+`:`−`}${Math.abs(a).toFixed(e.decimals)}${e.unit}</span>
    <span class="gd-bar"><i class="gd-keep" style="width:${r.toFixed(1)}%"></i><i class="gd-change" style="width:${i.toFixed(1)}%"></i></span>
  </div>`}function Ee(e,t,n,r,i=`Equipped`,a=``){let o=xe(n,r),s=o.filter(e=>e.after>e.before).length,c=o.length-s,l=o.length===0?`No change to your stats`:c===0?`All gains`:s===0?`All losses`:`${s} up · ${c} down`,u=o.slice(0,Ce),d=o.length-u.length;return`<div class="gd-head"><span class="gd-verb">${O(i)}</span><b class="${t}">${O(e)}</b>${a?`<span class="gd-meta">${O(a)}</span>`:``}<em class="gd-verdict ${c===0&&s?`good`:s===0&&c?`bad`:``}">${l}</em></div>
    <div class="gd-grid">${u.map(Te).join(``)}</div>${d>0?`<div class="gd-more">+${d} more</div>`:``}`}var De;function k(e,t,n,r,i=`Equipped`,a=5200,o=``){let s=document.getElementById(`gear-diff`);s||(s=document.createElement(`div`),s.id=`gear-diff`,s.setAttribute(`role`,`status`),s.addEventListener(`click`,()=>s.classList.remove(`show`)),document.body.appendChild(s)),s.innerHTML=Ee(e,t,n,r,i,o),s.classList.remove(`show`),s.offsetWidth,s.classList.add(`show`),window.clearTimeout(De),De=window.setTimeout(()=>s.classList.remove(`show`),a)}typeof window<`u`&&window.addEventListener(`hashchange`,()=>document.getElementById(`gear-diff`)?.classList.remove(`show`));var Oe={str:[`ring_life`,`ring_gold`],dex:[`ring_speed`,`ring_flask`],int:[`ring_res`,`ring_rarity`]},ke=e=>e.id===`core`?`core`:e.mastery?`mastery`:e.keystone?`notable`:`minor`;function Ae(e){let t=Oe[e],n=[u.passives.get(`core`),...u.passiveList.filter(t=>t.branch===e),...t.map(e=>u.passives.get(e))],r=new Set(n.map(e=>e.id)),i=new Map;i.set(`core`,{x:0,y:0});let a=n.filter(t=>RegExp(`^${e}_\\d+$`).test(t.id)).sort((e,t)=>Number(e.id.split(`_`)[1])-Number(t.id.split(`_`)[1]));a.forEach((e,t)=>i.set(e.id,{x:0,y:t+1}));let o=new Map(a.map((e,t)=>[e.id,t+1])),s=new Map;for(let t of n){let n=RegExp(`^${e}_([a-z]+)_(\\d+)$`).exec(t.id);n&&s.set(n[1],[...s.get(n[1])??[],t])}[...s.values()].map(e=>e.sort((e,t)=>Number(e.id.split(`_`)[2])-Number(t.id.split(`_`)[2]))).sort((e,t)=>(o.get(e[0].links[0])??0)-(o.get(t[0].links[0])??0)).forEach((e,t)=>{let n=t%2==0?-1:1,r=o.get(e[0].links[0])??1,a=[[1.2,.6],[2.2,1.5],[2.2,2.5],[2.2,3.5]];e.forEach((e,t)=>{let[o,s]=a[Math.min(t,a.length-1)];i.set(e.id,{x:n*o,y:r+s+Math.max(0,t-3)})})});let c=[[1.1,.55],[2,1.25]];t.forEach((e,t)=>i.set(e,{x:c[t][0],y:c[t][1]}));let l=a.length;n.filter(e=>e.mastery).sort((e,t)=>e.id.localeCompare(t.id)).forEach((e,t,n)=>{let r=n.length===1?0:t===0?-.95:.95;i.set(e.id,{x:r,y:l+1.7})});let d=n.map(e=>{let t=i.get(e.id)??{x:0,y:0},n=[...new Set(e.links.filter(e=>!r.has(e)).map(e=>e.split(`_`)[0]))].filter(e=>e===`str`||e===`dex`||e===`int`);return{def:e,x:t.x,y:t.y,tier:ke(e),crossTo:n}}),f=new Set,p=[];for(let e of n)for(let t of e.links){if(!r.has(t))continue;let n=[e.id,t].sort().join(`|`);f.has(n)||(f.add(n),p.push({a:t,b:e.id}))}let m=d.map(e=>e.x),h=d.map(e=>e.y);return{nodes:d,edges:p,minX:Math.min(...m),maxX:Math.max(...m),minY:Math.min(...h),maxY:Math.max(...h)}}var A=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]??e),j={mainHand:`Main hand`,offHand:`Off hand`,helm:`Helm`,body:`Body`,gloves:`Gloves`,boots:`Boots`,belt:`Belt`,ring1:`Ring`,ring2:`Ring`,amulet:`Amulet`},je=(e,t)=>`data-place="${e}" data-id="${A(t)}"`;function Me(e,t){if(!e.state.showHints)return``;let n=e.scoreDelta(t);return n===null?``:n>.5?`<span class="badge up">▲ ${n.toFixed(0)}</span>`:n<-.5?`<span class="badge down">▼</span>`:`<span class="badge same">≈</span>`}function Ne(e){return e.sockets.length===0?``:`<span class="sockets">${e.sockets.map((t,n)=>`<i class="socket ${t}${e.runes?.[n]?` filled`:``}"></i>`).join(``)}</span>`}function Pe(e,t){let n=e?C(`icons`,ue(t?.uniqueId)??re(e),`glyph-img`):``;return n?`<span class="glyph art">${n}</span>`:`<span class="glyph">${A(e?.abbrev??`???`)}</span>`}function Fe(t,n,r,i=``){let a=e(n,u),o=u.bases.get(n.baseId),s=i?`div`:`button`;return`
    <${s} class="item-row r-${n.rarity}${n.corrupted?` corrupted`:``}${r===`inventory`&&(t.scoreDelta(n)??0)>.5?` is-upgrade`:``}"${i?``:` data-act="select" ${je(r,n.id)}`}>
      ${Pe(o,n)}
      <span class="item-main">
        <span class="item-name">${t.isLocked(n.id)?`★ `:``}${A(a.name)}</span>
        <span class="item-sub">${A(a.baseName)} · ilvl ${n.itemLevel}${n.affixes.length?` · ${n.affixes.length} mod${n.affixes.length===1?``:`s`}`:``} ${n.sockets.length?`· ${n.sockets.length}S `:``}${Ne(n)}</span>
      </span>
      ${i?`<span class="row-end">${r===`equipment`?``:Me(t,n)}${i}</span>`:r===`equipment`?``:Me(t,n)}
    </${s}>`}function M(e,t,n,r){return t.length===0?`<p class="empty">${A(r)}</p>`:`<div class="list">${[...t].sort((e,t)=>Number(t.rarity===`unique`)-Number(e.rarity===`unique`)).map(t=>Fe(e,t,n)).join(``)}</div>`}function Ie(e,t){let n=e.state,r=f(n.charLevel),i=n.charLevel>=a.level?100:Math.min(100,n.xp/r*100);return`
    <header class="lab-header has-back">
      ${t.mode===`game`?`<button class="btn btn-small lab-back" data-act="resume" aria-label="Back to game">‹ Back</button>`:`<a class="btn btn-small lab-back" href="#" aria-label="Back to title">‹ Back</a>`}
      <div class="lab-title">
        <strong>${t.mode===`game`?`Bag &amp; Gear`:`Loot Lab`}</strong>
        <span>Level ${n.charLevel}${t.mode===`game`?``:` · zone ${n.zoneLevel}`}</span>
      </div>
      <div class="xp" title="${n.xp} / ${r} XP"><div class="xp-fill" style="width:${i.toFixed(1)}%"></div></div>
    </header>`}function Le(e,t){let n=e.state,r=n.log[0]??`Nothing has died yet.`;return`
    <section class="dials">
      <label class="dial">
        <span>Zone level <b id="zone-label">${n.zoneLevel}</b></span>
        <input type="range" id="zoneLevel" min="1" max="${a.level}" value="${n.zoneLevel}" />
      </label>
      <label class="check"><input type="checkbox" id="followLevel" ${n.followLevel?`checked`:``} /> Zone follows my level</label>
      <details>
        <summary>Lab dials · rarity +${e.rarityBonus()}% · quantity +${n.quantityExtra}%</summary>
        <label class="dial"><span>Extra item rarity <b id="rarity-label">+${n.rarityExtra}%</b></span><input type="range" id="rarityExtra" min="0" max="300" step="10" value="${n.rarityExtra}" /></label>
        <label class="dial"><span>Extra item quantity <b id="quantity-label">+${n.quantityExtra}%</b></span><input type="range" id="quantityExtra" min="0" max="300" step="10" value="${n.quantityExtra}" /></label>
        <p class="hint">Gear with "Rarity of Items found" adds to the rarity bonus automatically.</p>
      </details>
    </section>

    <section class="kills">
      <button class="btn kill k-normal" data-act="kill" data-kind="normal">Kill<small>monster</small></button>
      <button class="btn kill k-magic" data-act="kill" data-kind="magic">Kill<small>magic pack</small></button>
      <button class="btn kill k-rare" data-act="kill" data-kind="rare">Kill<small>rare monster</small></button>
      <button class="btn kill k-boss" data-act="kill" data-kind="boss">Kill<small>boss</small></button>
    </section>
    <p class="last">${A(r)}</p>

    <section>
      <div class="section-head">
        <h2>Ground <span class="count">${n.ground.length}</span></h2>
        <div class="row-actions">
          <button class="btn btn-small btn-primary" data-act="take-all" ${n.ground.length?``:`disabled`}>Take all</button>
        </div>
      </div>
      <p class="hint">Take all keeps everything you did not mark for auto-salvage (${n.autoSalvage.normal?`Normal`:``}${n.autoSalvage.normal&&n.autoSalvage.magic?` and `:``}${n.autoSalvage.magic?`Magic`:``}${!n.autoSalvage.normal&&!n.autoSalvage.magic?`nothing`:``}). Salvage by tier below; uniques and starred items are never salvaged.</p>
      ${Ue(e,t,`ground`)}
      ${M(e,n.ground,`ground`,`Kill something.`)}
    </section>`}function N(e,t,n=``){return`<div class="stat ${n}"><span>${A(e)}</span><b>${A(String(t))}</b></div>`}function P(e,t,n){let r=e.state.equipment[t],i=r?u.bases.get(r.baseId):void 0;return r?`<button class="doll-slot r-${r.rarity}${r.corrupted?` corrupted`:``}" style="grid-area:${n}" data-act="select" ${je(`equipment`,r.id)}>
    ${Pe(i,r)}<span class="doll-label">${j[t]}</span></button>`:`<div class="doll-slot empty" style="grid-area:${n}"><span class="glyph">—</span><span class="doll-label">${j[t]}</span></div>`}function Re(e){let t=C(`dolls`,e.state.classId,`doll-figure`);return`
    <div class="paperdoll-wrap">
      <div class="paperdoll${t?` has-figure`:``}">
        ${t}
        <svg class="doll-silhouette" viewBox="0 0 100 200" aria-hidden="true">
          <circle cx="50" cy="26" r="16" />
          <path d="M28 50 Q50 40 72 50 L78 120 Q50 132 22 120 Z" />
          <rect x="10" y="55" width="14" height="60" rx="6" />
          <rect x="76" y="55" width="14" height="60" rx="6" />
          <rect x="30" y="120" width="16" height="65" rx="6" />
          <rect x="54" y="120" width="16" height="65" rx="6" />
        </svg>
        ${P(e,`helm`,`helm`)}
        ${P(e,`amulet`,`amulet`)}
        ${P(e,`mainHand`,`mainhand`)}
        ${P(e,`body`,`body`)}
        ${P(e,`offHand`,`offhand`)}
        ${P(e,`ring1`,`ring1`)}
        ${P(e,`ring2`,`ring2`)}
        ${P(e,`gloves`,`gloves`)}
        ${P(e,`belt`,`belt`)}
        ${P(e,`boots`,`boots`)}
      </div>
    </div>`}var F=(e,t,n,r=``,i=null)=>`<div class="cs-tile ${e}"><small>${C(`icons`,i,`cs-glyph`)}${A(t)}</small><b>${A(String(n))}</b>${r?`<em>${A(r)}</em>`:``}</div>`;function ze(e){let t=ie(e.state.classId).skills,n=te(e.state.classId,e.state.skillLevels),r=t.map((e,t)=>{let r=se(e),i=n[t]??0,a=r.cooldown>0?`${r.cooldown}s cooldown${r.mana?` · ${r.mana} mana`:``}`:`Automatic`;return`<li class="skill-row${i?``:` locked`}"><span class="sk-name">${A(r.name)}</span><span class="sk-lv">${i?`Lv ${i}/8`:`Not learned`}</span><span class="sk-desc">${A(r.description)}${i?` <em>${A(a)}</em>`:``}</span></li>`}).join(``),i=ce.filter(t=>(e.state.upgrades[t.id]??0)>0).map(t=>`<li><span>${C(`icons`,ae(t.id),`cs-glyph`)}${A(t.name)} <small>×${e.state.upgrades[t.id]}</small></span><em>${A(t.describe(e.state.upgrades[t.id]))}</em></li>`).join(``);return`<div class="char-skills"><h3>Skills</h3><ul class="skill-list">${r}</ul>${i?`<h3>Level-up picks</h3><ul class="pick-list">${i}</ul>`:``}</div>`}function Be(e,n){let r=e.state,i=f(r.charLevel),a=Math.max(0,Math.min(100,r.xp/Math.max(1,i)*100)),o=e=>`conic-gradient(var(--gold) ${e*3.6}deg, rgba(255,255,255,0.1) 0)`,s=[[`Fire`,`fire`],[`Cold`,`cold`],[`Lightning`,`lightning`],[`Chaos`,`chaos`]].map(([e,t])=>{let r=n.resistances[t],i=n.resistancesRaw[t],a=Math.max(0,Math.min(100,r/75*100));return`<div class="cs-res ${t}${r<0?` neg`:``}${r>=75?` capped`:``}">
      <span class="cs-res-name">${C(`icons`,x(`resist-${t}`),`cs-glyph`)}${e}</span>
      <span class="cs-bar"><i style="width:${a}%"></i></span>
      <span class="cs-res-val">${r}%${i>r?`<small> (${i})</small>`:``}</span>
    </div>`}).join(``),c=n.damageMix,l=[`physical`,`fire`,`cold`,`lightning`,`chaos`].filter(e=>c[e]>.005),u=`<div class="cs-mix" role="img" aria-label="Damage mix">${l.map(e=>`<i class="${e}" style="width:${(c[e]*100).toFixed(1)}%" title="${e} ${Math.round(c[e]*100)}%"></i>`).join(``)}</div>
    <div class="cs-mix-legend">${l.map(e=>`<span class="${e}">${e} ${Math.round(c[e]*100)}%</span>`).join(``)}</div>`,d=n.ailments,p=[`bleed`,`ignite`,`shock`,`poison`,`chill`].filter(e=>d[e]>0).map(e=>`<span class="cs-chip ${e}">${C(`icons`,le(e),`cs-glyph`)}${e} ${d[e]}%</span>`).join(``),m=(e,t)=>`<div class="cs-attr ${e}"><b>${n.attributes[e]}</b><small>${t}</small></div>`;return`<div class="charsheet">
    <div class="cs-top">
      <div class="cs-ring" style="background:${o(a)}"><span>${n.level}</span></div>
      <div class="cs-top-text"><strong>Level ${n.level}</strong><span class="cs-bar xp"><i style="width:${a}%"></i></span><small>${r.xp} / ${i} xp</small></div>
    </div>

    <div class="cs-hero">
      <div class="cs-dps"><b>${n.dps.toFixed(1)}</b><small>damage per second</small></div>
      <div class="cs-offense">
        ${F(``,`Per hit`,`${n.hitMin}–${n.hitMax}`)}
        ${F(``,`Attacks / s`,n.attacksPerSecond.toFixed(2))}
        ${F(``,`Crit`,`${n.critChance.toFixed(0)}%`,`×${n.critMulti.toFixed(2)}`,x(`crit`))}
      </div>
      ${u}
      ${p?`<div class="cs-chips">${p}</div>`:``}
    </div>

    <div class="cs-vitals">
      ${F(`life`,`Life`,n.life,n.lifeRegen?`+${n.lifeRegen}/s`:``,x(`life`))}
      ${F(`mana`,`Mana`,n.mana,``,x(`mana`))}
      ${F(`ward`,`Ward`,n.ward,n.level<20?`unlocks at level 20`:``,x(`ward`))}
    </div>

    <div class="cs-attrs">${m(`str`,`Strength`)}${m(`dex`,`Dexterity`)}${m(`int`,`Intelligence`)}</div>

    <div class="cs-defence">
      ${F(`armour`,`Armour`,n.armour,``,x(`armour`))}
      ${F(`evasion`,`Evasion`,n.evasion,``,x(`evasion`))}
      ${F(`block`,`Block`,`${n.block}%`,``,x(`block`))}
    </div>

    <div class="cs-resists"><small class="cs-title">Resistances <em>(cap 75%)</em></small>${s}</div>

    <div class="cs-misc">
      ${F(``,`Move speed`,`+${n.movementSpeed}%`,``,x(`speed`))}
      ${F(``,`Item rarity`,`+${n.itemRarity+ne(r.upgrades).luckFlat+t(r.blessings).luckFlat}%`,``,x(`rarity`))}
      ${F(``,`Spell damage`,`+${n.spellDamagePct}%`)}
    </div>
  </div>`}function Ve(e,t){let r=e.state,i=e.summary(),a=n.map(t=>{let n=r.equipment[t];return`
      <div class="slot">
        <span class="slot-label">${j[t]}</span>
        ${n?Fe(e,n,`equipment`):`<div class="item-row empty-slot"><span class="glyph">—</span><span class="item-main"><span class="item-sub">Empty</span></span></div>`}
      </div>`}).join(``);return`
    <section class="gear-equip">
      <div class="section-head"><h2>Equipment</h2>${t.mode===`game`?`<button class="btn btn-small" data-act="auto-equip">Auto-Equip</button>`:``}</div>
      <div class="gear-columns">
        ${Re(e)}
        <div class="slots">${a}</div>
      </div>
    </section>
    <section class="gear-char">
      <h2>Character</h2>
      ${C(`classes`,e.state.classId,`char-portrait`)}
      ${Be(e,i)}
      ${ze(e)}
    </section>`}var He=[{id:`normal`,label:`Normal`,rarities:[`normal`]},{id:`magic`,label:`Up to Magic`,rarities:[`normal`,`magic`]},{id:`rare`,label:`Up to Rare`,rarities:[`normal`,`magic`,`rare`]}];function Ue(e,t,n){return`<div class="row-actions salvage-tiers"><span class="hint">Salvage</span>${He.map(r=>{let i=e.salvageCount(n,r.rarities),a=t.confirmSalvage===`${n}:${r.id}`;return`<button class="btn btn-small ${a?`btn-danger`:``}" data-act="salvage-tier" data-place="${n}" data-tier="${r.id}" ${i?``:`disabled`}>${a?`Tap again: salvage ${i}`:`${r.label} · ${i}`}</button>`}).join(``)}</div>`}function We(e,t){let n=e.state;return`
    <section class="bag-items">
      <div class="section-head">
        <h2>Bag <span class="count">${n.inventory.length}/${e.bagSize()}</span></h2>
      </div>
      ${Ue(e,t,`inventory`)}
      <p class="hint">Uniques and starred items are locked and never salvaged. Unlock one from its details.</p>
      ${M(e,n.inventory,`inventory`,`Your bag is empty. Take something from the ground.`)}
    </section>
    <section class="bag-runes">
      <div class="section-head"><h2>Rune pouch <span class="count">${n.runes.length}</span></h2>${e.runeGroups().some(e=>e.count>=3&&e.level<5)?`<button class="btn btn-small" data-act="fuse-all">Fuse all</button>`:``}</div>
      <p class="hint">Open an item and tap a socket to set a rune. Three of a kind and level fuse into the next level.</p>
      ${tt(e)}
    </section>`}var I={str:`Strength`,dex:`Dexterity`,int:`Intelligence`},Ge={str:`#d9574b`,dex:`#58b368`,int:`#5b8be6`},Ke={heart:`M12 20.5s-7.5-4.8-9.6-9.4C1 8.2 2.6 4.8 6 4.8c2.1 0 3.5 1 4.2 2.3.7-1.3 2.1-2.3 4.2-2.3 3.400 0 5 3.400 3.600 6.300-2.100 4.600-9.600 9.400-9.600 9.400z`,shield:`M12 3l8 3v6c0 4.600-3.300 8-8 9.200C7.300 20 4 16.600 4 12V6l8-3z`,blade:`M5 19L19 5m-5 0h5v5M7 14l3 3M4 20l2.500-2.500`,bolt:`M13 2.500L5.500 13H11l-1 8.500L18 10.500h-5.500L13 2.500z`,aim:`M12 7.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9zM12 3v3.500M12 17.500V21M3 12h3.500M17.500 12H21`,chevrons:`M6 6l6 6-6 6M13 6l6 6-6 6`,drop:`M12 3s6.200 6.600 6.200 11a6.200 6.200 0 0 1-12.400 0C5.800 9.600 12 3 12 3z`,flame:`M12 3c.800 4 5 5.200 5 10a5 5 0 0 1-10 0c0-2 1-3.200 2.200-4.200 0 2 .900 3 2 3C10.200 8.800 10.800 6 12 3z`,star:`M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 17.200 6.700 20l1.100-6L3.400 9.800l6-.8L12 3.500z`,plus:`M12 5v14M5 12h14`};function qe(e){let t=(e.mods.find(e=>e.value>0)??e.mods[0])?.stat??``,n=e=>e.test(t);return n(/^life|regen$/)?`heart`:n(/armour|block|ward_|^all_res|_res$/)?`shield`:n(/^damage|dot_pct|bleed|poison/)?`blade`:n(/attack_speed/)?`bolt`:n(/crit/)?`aim`:n(/evasion|movement/)?`chevrons`:n(/mana|flask|pickup/)?`drop`:n(/elemental|ignite|shock|lantern|spell/)?`flame`:n(/rarity|gold/)?`star`:`plus`}var Je=96,Ye=84,Xe=64,Ze=44,Qe={core:30,minor:21,notable:28,mastery:38},$e={core:`Starting node`,minor:`Minor`,notable:`Notable`,mastery:`Mastery`};function et(e,t){let n=e.state,r=e.passivePointsLeft(),i=t.treeBranch,a=Ge[i],s=Ae(i),c=e=>(e-s.minX)*Je+Xe,l=e=>(e-s.minY)*Ye+Ze,d=(s.maxX-s.minX)*Je+128,f=(s.maxY-s.minY)*Ye+Ze+58,p=new Map(s.nodes.map(e=>[e.def.id,e])),m=new Set(n.passives),h=new Set(s.nodes.filter(e=>!m.has(e.def.id)&&o(e.def.id,n.passives,999,u).ok).map(e=>e.def.id)),g=s.edges.map(({a:e,b:t})=>{let n=p.get(e),r=p.get(t);return`<line class="edge ${m.has(e)&&m.has(t)?`taken`:m.has(e)&&h.has(t)||m.has(t)&&h.has(e)?`open`:`far`}" x1="${c(n.x)}" y1="${l(n.y)}" x2="${c(r.x)}" y2="${l(r.y)}" />`}).join(``),_=s.nodes.map(e=>{let n=e.def.id,r=m.has(n)?`have`:h.has(n)?`can`:`locked`,i=Qe[e.tier],a=c(e.x),o=l(e.y),s=t.treeSelected===n,u=Ke[qe(e.def)],d=i*1.05/24,f=e.tier===`notable`||e.tier===`mastery`?`<circle class="ring" r="${i-5}" />`:``,p=e.tier===`mastery`?`<circle class="ring2" r="${i+5}" />`:``,g=e.crossTo.length?`<text class="cross" x="${i+6}" y="4">⇄ ${e.crossTo.map(e=>I[e].slice(0,3)).join(` · `)}</text>`:``,_=e.def.name.length>15?`${e.def.name.slice(0,14)}…`:e.def.name;return`<g class="tn ${e.tier} ${r}${s?` sel`:``}" transform="translate(${a} ${o})" data-act="tree-select" data-id="${n}" role="button" tabindex="0" aria-label="${A(e.def.name)}, ${$e[e.tier].toLowerCase()}, ${r===`have`?`taken`:r===`can`?`available`:`not yet reachable`}">
      <circle class="halo" r="${i+8}" />${p}
      <circle class="body" r="${i}" />${f}
      <g class="glyph" transform="translate(${-12*d} ${-12*d}) scale(${d})"><path d="${u}" /></g>
      <text class="lbl" y="${i+14}">${A(_)}</text>${g}
    </g>`}).join(``),v=t.treeSelected?p.get(t.treeSelected):void 0,y=``;if(v){let e=v.def.id,t=m.has(e),n=h.has(e),i=t?`<span class="badge same">Taken</span>`:n&&r>0?`<button class="btn btn-primary btn-small" data-act="passive" data-id="${e}">Take (1 point)</button>`:n?`<span class="badge down">No passive points left</span>`:`<span class="badge down">Take a connected node first</span>`,a=Qe[v.tier],o=c(v.x),s=l(v.y),u=Math.min(250,d-8),p=o+a+12;p+u>d-4&&(p=o-a-12-u),p=Math.max(4,Math.min(d-u-4,p));let g=Math.max(4,Math.min(f-190,s-28));y=`<div class="tree-pop ${v.tier}" style="left:${p}px;top:${g}px;width:${u}px" role="dialog" aria-label="${A(v.def.name)}">
      <button class="tp-close" data-act="tree-select" data-id="" aria-label="Close">×</button>
      <div class="tp-head"><strong>${A(v.def.name)}</strong><span class="tp-tier">${$e[v.tier]}</span></div>
      <ul class="tp-mods">${v.def.mods.map(e=>`<li class="${e.value<0?`neg`:``}">${A(e.text)}</li>`).join(``)}</ul>
      ${v.tier===`mastery`?`<p class="hint">A rare, build-defining choice, and usually costs something.</p>`:``}
      <div class="tp-action">${i}</div>
    </div>`}let ee=[`str`,`dex`,`int`].map(e=>`<button class="btn btn-small ${e===i?`active`:``}" data-act="tree-branch" data-branch="${e}" style="${e===i?`border-color:${Ge[e]}`:``}">${I[e]}</button>`).join(``);return`
    <section class="tree-section" style="--accent:${a}">
      <div class="section-head"><h2>Passives <span class="count">${r} point${r===1?``:`s`} left</span></h2><button class="btn btn-small" data-act="passive-reset" ${n.passives.length>1?``:`disabled`}>Reset</button></div>
      <div class="row-actions" style="margin-bottom:8px">${ee}</div>
      <div class="tree-legend"><span class="lg minor"></span>Minor <span class="lg notable"></span>Notable <span class="lg mastery"></span>Mastery<span class="tree-tip">Tap a node to read it. Drag to look around.</span></div>
      <div class="tree-canvas" data-centre-x="${c(0)}">
        <div class="tree-wrap" style="width:${d}px;height:${f}px">
        <svg class="tree-svg" width="${d}" height="${f}" viewBox="0 0 ${d} ${f}" role="group" aria-label="${I[i]} passive tree">
          <defs>
            <radialGradient id="tn-body" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#3a3326" /><stop offset="1" stop-color="#14110e" /></radialGradient>
            <radialGradient id="tn-have" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#7a5a1c" /><stop offset="1" stop-color="#2a1d08" /></radialGradient>
            <radialGradient id="tn-mastery" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#4d3a6a" /><stop offset="1" stop-color="#17102a" /></radialGradient>
            <filter id="tn-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5" /></filter>
          </defs>
          <g class="edges">${g}</g>
          <g class="nodes">${_}</g>
        </svg>
        ${y}
        </div>
      </div>
    </section>`}function tt(e){let t=e.runeGroups();return t.length===0?`<p class="empty">No runes yet. Monsters drop them; rares and bosses more often.</p>`:`<div class="list">${t.map(e=>{let t=u.runes.get(e.runeId);return t?`
      <div class="rune-row">
        ${b(t.id)?C(`icons`,b(t.id),`rune-img`):`<i class="socket ${t.colour} big"></i>`}
        <span class="item-main"><span class="item-name">${A(t.name)} <b>L${e.level}</b> ×${e.count}</span><span class="item-sub">${A(l(t,e.level))}</span></span>
        ${e.count>=3&&e.level<5?`<button class="btn btn-small" data-act="fuse" data-rune="${e.runeId}" data-level="${e.level}">Fuse 3</button>`:``}
      </div>`:``}).join(``)}</div>`}function nt(e,t){let n=e.state,r=`
    <section>
      <div class="section-head"><h2>Stash <span class="count">${n.stash.length}/${a.stash}</span></h2></div>
      ${M(e,n.stash,`stash`,`Nothing stashed yet.`)}
    </section>`;if(t.embedded&&t.tab===`stash`)return r;let i=`
    <section>
      <div class="section-head"><h2>Shared stash <span class="count">${e.shared.length}/${a.shared}</span></h2></div>
      <p class="hint">Every hero on this device can open this stash. Shields, quivers and spell books only fit their own class, so put the ones you cannot wear here for another hero. Open an item and tap Share.</p>
      ${M(e,e.shared,`shared`,`Nothing shared yet.`)}
    </section>`;return t.embedded?i:r+i}function rt(e,t){let n=e.state,r=h.map(e=>{let t=n.wallet[e.id]??0,r=n.wallet[`shard:${e.id}`]??0;return`
      <div class="orb ${t?``:`none`}">
        ${T(e.id)?`<span class="orb-short art">${C(`icons`,T(e.id),`orb-img`)}</span>`:`<span class="orb-short">${e.short}</span>`}
        <span class="orb-main"><span class="orb-name">${A(e.name)} <b>×${t}</b></span><span class="orb-desc">${A(e.description)}</span>
        <span class="shards"><i style="width:${r/10*100}%"></i></span><span class="orb-desc">${r}/10 shards</span></span>
      </div>`}).join(``),i=n.stats.kills,a=n.stats.drops,o=Math.max(1,Math.round((Date.now()-n.stats.started)/6e4));return`
    <section><div class="section-head"><h2>Gold</h2><span class="count">${n.gold}</span></div></section>
    <section><h2>Orbs</h2><div class="orbs">${r}</div></section>
    <section>
      <h2>Lab settings</h2>
      <label class="check"><input type="checkbox" id="showHints" ${n.showHints?`checked`:``} /> Show upgrade hints (▲ ▼ ≈ badges)</label>
      <label class="check"><input type="checkbox" id="autoNormal" ${n.autoSalvage.normal?`checked`:``} /> Take all auto-salvages Normal items</label>
      <label class="check"><input type="checkbox" id="autoMagic" ${n.autoSalvage.magic?`checked`:``} /> Take all auto-salvages Magic items</label>
      <h3>Loot filter</h3>
      <p class="hint">Hidden drops are salvaged into shards the moment you walk over them, so nothing is wasted.</p>
      ${pe.map(e=>`<label class="check opt"><input type="radio" name="filter" id="filter-${e.id}" value="${e.id}" ${n.filter===e.id?`checked`:``} /><span><b>${A(e.name)}</b><small class="hint">${A(e.description)}</small></span></label>`).join(``)}
    </section>
    <section>
      <h2>Session</h2>
      <div class="stats">
        ${N(`Kills`,`${i.normal+i.magic+i.rare+i.boss} (${i.rare} rare, ${i.boss} boss)`)}
        ${N(`Drops`,`${a.normal+a.magic+a.rare+a.unique}`)}
        ${N(`Rares / uniques`,`${a.rare} / ${a.unique}`)}
        ${N(`Upgrades equipped`,n.stats.upgrades)}
        ${N(`Orbs used`,n.stats.orbsUsed)}
        ${N(`Items salvaged`,n.stats.salvaged)}
        ${N(`Minutes in lab`,o)}
      </div>
      <h3>Recent</h3>
      <ul class="log">${n.log.slice(0,12).map(e=>`<li>${A(e)}</li>`).join(``)||`<li>Nothing yet.</li>`}</ul>
      <button class="btn btn-small btn-danger" data-act="reset">${t.confirmReset?`Tap again to wipe the lab`:`Reset lab`}</button>
    </section>`}function it(e,t){let n=e.state;return`<nav class="tabbar">${[...t.mode===`game`?[]:[[`hunt`,`Hunt`,n.ground.length?String(n.ground.length):``]],[`gear`,`Gear`,e.upgradeSlotCount()?`▲${e.upgradeSlotCount()}`:``],[`bag`,`Bag`,`${n.inventory.length}`],[`stash`,`Stash`,n.stash.length?String(n.stash.length):``],[`tree`,`Tree`,e.passivePointsLeft()?String(e.passivePointsLeft()):``],[`orbs`,`Orbs`,String(Object.entries(n.wallet).filter(([e])=>!e.startsWith(`shard:`)).reduce((e,[,t])=>e+t,0))]].map(([e,n,r])=>`<button class="tab ${t.tab===e?`active`:``}" data-act="tab" data-tab="${e}">${n}${r?`<span class="tab-badge">${r}</span>`:``}</button>`).join(``)}</nav>`}function at(e,t,n=!1){let r=t?Pe(u.bases.get(t.baseId),t):``;return`
    <div class="tip r-${e.rarity}">
      <div class="tip-top">${r}<div class="tip-head">
        <span class="tip-name">${A(e.name)}</span>
        ${e.rarity===`normal`?``:`<span class="tip-base">${A(e.baseName)}</span>`}
        <span class="tip-type">${A(e.typeLine)} · ilvl ${e.itemLevel}${e.requirements?` · Req ${A(e.requirements)}`:``}</span>
        <span class="tip-state">${n?`<b class="tip-worn">Equipped</b>`:``}<span>${e.sockets.length?`${e.sockets.length} socket${e.sockets.length===1?``:`s`}`:`No sockets`}</span></span>
      </div></div>
      ${e.baseStats.length?`<ul class="base-stats">${e.baseStats.map(e=>`<li>${A(e)}</li>`).join(``)}</ul>`:``}
      ${e.implicit?`<ul class="mods implicit"><li class="mod implicit"><span>${A(e.implicit.text)}</span><em>${A(e.implicit.range??``)}</em></li></ul>`:``}
      ${e.affixes.length?`<ul class="mods">${e.affixes.map(e=>`<li class="mod ${e.kind}${e.perfect?` perfect`:``}"><span>${A(e.text)}</span>${e.tier?`<em>T${e.tier}${e.range?` · ${A(e.range)}`:``}</em>`:e.range?`<em>${A(e.range)}</em>`:``}</li>`).join(``)}</ul>`:``}
      ${e.keystone?`<p class="keystone">${A(e.keystone)}</p>`:``}
      ${e.flavour?`<p class="flavour">${A(e.flavour)}</p>`:``}
      <div class="tip-foot">
        ${e.sockets.length?`<span class="sockets">${e.sockets.map(e=>`<i class="socket ${e}"></i>`).join(``)}</span>`:`<span></span>`}
        ${e.corrupted?`<span class="corrupt">Corrupted</span>`:``}${e.crafted?`<span class="crafted">Crafted</span>`:``}
        <span class="score">score ${e.score.toFixed(0)}</span>
      </div>
    </div>`}function ot(t,n,r){if(r===`equipment`)return``;let i=t.comparisonFor(n);if(!i)return``;let a=S(n,u),o=i.current?S(i.current,u):null,s=(e,t)=>e?e.global[t]??0:0,c=[];(a.weapon||o?.weapon)&&c.push([`DPS`,a.weapon?.dps??0,o?.weapon?.dps??0]),(a.defence||o?.defence)&&(c.push([`Armour`,a.defence?.armour??0,o?.defence?.armour??0]),c.push([`Evasion`,a.defence?.evasion??0,o?.defence?.evasion??0]),c.push([`Ward`,a.defence?.ward??0,o?.defence?.ward??0])),c.push([`Life`,s(a,`life_flat`),s(o,`life_flat`)]);let l=e=>s(e,`fire_res`)+s(e,`cold_res`)+s(e,`lightning_res`)+3*s(e,`all_res`);c.push([`Ele. res total`,l(a),l(o)]),c.push([`Move speed`,s(a,`movement_speed`),s(o,`movement_speed`)]);let d=c.filter(([,e,t])=>e!==0||t!==0).map(([e,t,n])=>{let r=Math.round((t-n)*10)/10;return`<div class="cmp-row"><span>${e}</span><b class="${r>0?`up`:r<0?`down`:`same`}">${r>0?`+`:``}${r}</b></div>`}).join(``),f=t.scoreDelta(n)??0;return`<div class="compare"><div class="cmp-head">${i.current?`Replaces <b>${A(e(i.current,u).name)}</b> (score ${t.score(i.current).toFixed(0)})`:`Fills your empty <b>${j[i.slot]}</b> slot`} ${t.state.showHints?`<span class="badge ${f>.5?`up`:f<-.5?`down`:`same`}">${f>0?`+`:``}${f.toFixed(0)}</span>`:``}</div>${d}</div>`}function st(e,t,n){if(n===`equipment`)return``;let r=e.comparisonFor(t),i=r?[r.slot]:[],a=e.attributes(i),o=S(t,u).requirements,s=Object.entries(o).filter(([e,t])=>t>a[e]).map(([e,t])=>`${t-a[e]} ${{str:`Str`,dex:`Dex`,int:`Int`}[e]}`),c=u.bases.get(t.baseId);return c?.classes&&!e.classOk(t)?`<p class="req-fail">Only ${A(c.classes.map(e=>oe[e]).join(` or `))} can wear this. Share it or stash it for another hero (in town).</p>`:s.length?`<p class="req-fail">You need ${A(s.join(`, `))} more to equip this.</p>`:``}function ct(e,t,n){if(!n.craftOpen)return``;let r=e.state,a=h.map(e=>{let n=r.wallet[e.id]??0,a=i(t,e.id,u),o=n>0&&a.ok,s=n===0?`none owned`:a.ok?``:a.reason;return`
      <button class="orb-btn ${o?``:`cant`}" data-act="orb" data-orb="${e.id}" ${o?``:`disabled`}>
        ${T(e.id)?`<span class="orb-short art">${C(`icons`,T(e.id),`orb-img`)}</span>`:`<span class="orb-short">${e.short}</span>`}
        <span class="orb-main"><span class="orb-name">${A(e.name)} <b>×${n}</b></span><span class="orb-desc">${A(s||e.description)}</span></span>
      </button>`}).join(``);return`<div class="craft">${n.craftNote?`<p class="craft-note">${A(n.craftNote)}</p>`:``}<div class="orbs">${a}</div></div>`}function lt(e,t,n,r){if(t.sockets.length===0)return``;let i=t.sockets.map((e,i)=>{let a=t.runes?.[i],o=a?u.runes.get(a.runeId):void 0;return`<button class="socket-cell ${e} ${n.socketPick===i?`open`:``}" data-act="socket-open" data-index="${i}" ${r}>
      <i class="socket ${e} big${a?` filled`:``}"></i>
      <span>${o?`${A(o.name)} L${a.level}`:`Empty`}</span>
      ${o&&a?`<em>${A(l(o,a.level))}</em>`:``}
    </button>`}).join(``),a=``;if(n.socketPick!==null&&n.socketPick<t.sockets.length){let i=t.sockets[n.socketPick],o=e.runeGroups().filter(e=>u.runes.get(e.runeId)?.colour===i);a=`<div class="socket-picker">
      ${t.runes?.[n.socketPick]?`<button class="btn btn-small" data-act="unsocket" data-index="${n.socketPick}" ${r}>Remove rune</button>`:``}
      ${o.length===0?`<p class="hint">No ${i} runes in your pouch.</p>`:o.map(e=>{let t=u.runes.get(e.runeId);return`<button class="rune-row pick" data-act="socket-put" data-index="${n.socketPick}" data-rune-instance="${e.ids[0]}" ${r}>
          ${b(t.id)?C(`icons`,b(t.id),`rune-img`):`<i class="socket ${t.colour} big"></i>`}
          <span class="item-main"><span class="item-name">${A(t.name)} <b>L${e.level}</b> ×${e.count}</span><span class="item-sub">${A(l(t,e.level))}</span></span>
        </button>`}).join(``)}
    </div>`}return`<div class="sockets-row">${i}</div>${a}`}function ut(t,n,r,i=!1){return`<div class="reward-card">${at(e(n,u),n,i)}${st(t,n,`stash`)}${ot(t,n,`stash`)}<div class="actions-row">${r}</div></div>`}function dt(t,n){if(!n.selected)return``;let{place:r,id:i}=n.selected,a=t.find(r,i);if(!a)return``;let o=e(a,u),s=je(r,i),c=[],l=`<button class="btn btn-primary" data-act="equip" ${s}>Equip</button>`;r===`ground`&&c.push(`<button class="btn btn-primary" data-act="take" ${s}>Take</button>`,l);let d=n.town?``:` disabled title="Only in town"`,f=`<button class="btn" data-act="share" ${s}${d||` title="Every hero on this device can take it from the shared stash"`}>Share</button>`;return r===`inventory`&&c.push(l,`<button class="btn" data-act="stash" ${s}${d}>Stash</button>`,f,`<button class="btn" data-act="drop" ${s}>Drop</button>`),r===`stash`&&c.push(l,`<button class="btn" data-act="to-bag" ${s}>To bag</button>`,f),r===`shared`&&c.push(`<button class="btn btn-primary" data-act="to-bag" ${s}>To bag</button>`,`<button class="btn" data-act="stash" ${s}${d}>To stash</button>`),r===`equipment`&&c.push(`<button class="btn" data-act="unequip" ${s}>Unequip</button>`),c.push(`<button class="btn ${n.craftOpen?`active`:``}" data-act="craft" ${s}>Craft</button>`,`<button class="btn ${t.isLocked(a.id)?`active`:``}" data-act="lock" ${s} title="A locked item is never sold or salvaged. Uniques start locked.">${t.isLocked(a.id)?`★ Locked`:`☆ Lock`}</button>`),`
    <div class="sheet-backdrop" data-act="close"></div>
    <div class="sheet" role="dialog" aria-label="${A(o.name)}">
      <button class="sheet-close" data-act="close" aria-label="Close">×</button>
      ${at(o,a,r===`equipment`)}
      ${lt(t,a,n,s)}
      ${st(t,a,r)}
      ${ot(t,a,r)}
      <div class="actions-row">${c.join(``)}</div>
      ${ct(t,a,n)}
      <div class="actions-danger"><span class="hint">Break it into shards</span><button class="btn btn-danger btn-small" data-act="salvage" ${s}>Salvage</button></div>
    </div>`}function ft(e,t){let n={hunt:e=>Le(e,t),gear:e=>Ve(e,t),bag:e=>We(e,t),stash:e=>nt(e,t),orbs:e=>rt(e,t),tree:e=>et(e,t),shared:e=>nt(e,t)}[t.tab](e);return t.embedded?`
    <div class="lab embedded">
      <main class="main" id="main" data-tab="${t.tab}">${n}</main>
      ${t.toast?`<div class="toast lab-toast">${A(t.toast)}</div>`:``}
      ${dt(e,t)}
    </div>`:`
    <div class="lab">
      ${Ie(e,t)}
      <main class="main" id="main" data-tab="${t.tab}">${n}</main>
      ${it(e,t)}
      ${t.toast?`<div class="toast lab-toast">${A(t.toast)}</div>`:``}
      ${dt(e,t)}
    </div>`}var L=()=>m();function pt(e,t={}){let n=t.mode??`lab`,r=t.store??new c(de().lab);t.store||(r.shared=g(),r.onShared=_);let i={tab:t.tab??(n===`game`?`gear`:`hunt`),selected:null,craftOpen:!1,toast:null,craftNote:null,confirmReset:!1,mode:n,socketPick:null,treeBranch:ve(r.state.classId),treeSelected:null,town:!0,...t.embedded?{embedded:!0}:{}},a,o=``,s=()=>{i.town=!t.inTown||t.inTown();let n=e.querySelector(`#main`)?.scrollTop??0,a=e.querySelector(`.tree-canvas`),s=a?.scrollLeft??0,c=a?.scrollTop??0,l=i.tab===`tree`?`tree:${i.treeBranch}`:``;e.innerHTML=ft(r,i);let u=e.querySelector(`#main`);u&&(u.scrollTop=n);let d=e.querySelector(`.tree-canvas`);if(d){if(l&&l!==o){let e=Number(d.dataset.centreX??0);d.scrollLeft=Math.max(0,e-d.clientWidth/2)}else d.scrollLeft=s,d.scrollTop=c;let e=d.querySelector(`.tree-pop`);if(e){let t=d.getBoundingClientRect(),n=e.getBoundingClientRect();n.right>t.right&&(d.scrollLeft+=n.right-t.right+8),n.left<t.left&&(d.scrollLeft-=t.left-n.left+8),n.bottom>t.bottom&&(d.scrollTop+=n.bottom-t.bottom+8),n.top<t.top&&(d.scrollTop-=t.top-n.top+8)}}o=l},l=e=>{i.toast=e,window.clearTimeout(a),a=window.setTimeout(()=>{i.toast=null,s()},Math.max(1800,1e3+e.length*45))},d=e=>{n===`game`&&y().play(e)},f=(e,n=!1,r,a=`denied`)=>{d(e.ok?r??`ui`:a),e.ok?e.message&&l(e.message):l(e.message),n&&e.ok&&(i.selected=null,i.craftOpen=!1,i.craftNote=null),L(),t.onChange?.(),s()},m=n=>{let a=n.target.closest(`[data-act]`);if(!a||!e.contains(a))return;let o=a.dataset.act,c=a.dataset.place??i.selected?.place,m=a.dataset.id??i.selected?.id;switch(o!==`reset`&&(i.confirmReset=!1),o!==`salvage-tier`&&(i.confirmSalvage=null),o){case`resume`:t.onClose?.();return;case`tab`:d(`ui_tab`),i.tab=a.dataset.tab,i.selected=null,i.craftOpen=!1,s();return;case`kill`:f(r.kill(a.dataset.kind));return;case`take-all`:f(r.takeAll());return;case`salvage-tier`:{let e=a.dataset.place,t=He.find(e=>e.id===a.dataset.tier);if(!t)return;let n=`${e}:${t.id}`;if(t.id===`rare`&&i.confirmSalvage!==n){i.confirmSalvage=n,d(`ui`),s();return}i.confirmSalvage=null,f(r.salvageAll(e,[...t.rarities]),!1,`salvage`);return}case`select`:d(`ui`),c&&m&&(i.selected={place:c,id:m},i.craftOpen=!1,i.craftNote=null,i.socketPick=null,s());return;case`fuse-all`:{let e=r.fuseAll();f(e,!1,e.ok?`rune_fuse`:void 0);return}case`fuse`:f(r.fuse(a.dataset.rune??``,Number(a.dataset.level)),!1,`rune_fuse`);return;case`auto-equip`:{let e=r.summary(),t=r.autoEquip();t.count>0&&(i.selected=null,k(`${t.count} item${t.count===1?``:`s`}`,`gd-r-rare`,e,r.summary())),f(t,!1,`equip_metal`);return}case`passive`:f(r.allocatePassive(a.dataset.id??``),!1,`passive`);return;case`passive-reset`:f(r.resetPassives());return;case`tree-select`:i.treeSelected=a.dataset.id||null,d(`ui`),s();return;case`tree-branch`:d(`ui_tab`),i.treeBranch=a.dataset.branch,i.treeSelected=null,ye(r.state.classId,i.treeBranch),s();return;case`close`:i.selected=null,i.craftOpen=!1,i.craftNote=null,s();return;case`craft`:i.craftOpen=!i.craftOpen,i.craftNote=null,s();return;case`reset`:if(!i.confirmReset){i.confirmReset=!0,s();return}r.reset(),i.confirmReset=!1,i.selected=null,f({ok:!0,message:`Lab reset.`});return}if(c&&m)switch(o){case`take`:{let e=r.take(m);e.ok&&(i.selected={place:`inventory`,id:m}),f(e);return}case`equip`:{let e=r.summary(),t=r.find(c,m),n=r.equip(c,m);n.ok&&(n.message=`Equipped.`,t&&k(p(t,u),`gd-r-${t.rarity}`,e,r.summary(),`Equipped`,5200,t.sockets.length?`${t.sockets.length} socket${t.sockets.length===1?``:`s`}`:`no sockets`));let i=r.find(`equipment`,m)??r.find(c,m),a=i?u.bases.get(i.baseId)?.category??``:``;f(n,!0,/cloth|leather|belt|ring|amulet/.test(a)?`equip_cloth`:`equip_metal`);return}case`unequip`:{let e=r.summary(),t=r.find(`equipment`,m),n=r.unequip(m);n.ok&&(i.selected={place:`inventory`,id:m},n.message=`Removed.`,t&&k(p(t,u),`gd-r-${t.rarity}`,e,r.summary(),`Removed`)),f(n,!1,`unequip`);return}case`stash`:{if(!i.town){l(`Items can only be stashed in town.`);return}let e=r.move(m,c,`stash`);e.ok&&(i.selected={place:`stash`,id:m}),f(e);return}case`share`:{if(!i.town){l(`Items can only be shared in town.`);return}let e=r.move(m,c,`shared`);e.ok&&(i.selected={place:`shared`,id:m},e.message=`Moved to the shared stash. Every hero can take it.`),f(e);return}case`to-bag`:{let e=r.move(m,c,`inventory`);e.ok&&(i.selected={place:`inventory`,id:m}),f(e);return}case`drop`:if(t.onDrop){let e=r.find(c,m);if(!e)return;if(!t.onDrop(e)){l(`There is no ground to drop it on here. Stash or salvage it instead.`);return}r.remove(c,m),f({ok:!0,message:`Dropped ${p(e,u)}.`},!0);return}f(r.move(m,c,`ground`),!0);return;case`lock`:l(r.toggleLock(m)?`Locked. It will not be sold or salvaged.`:`Unlocked.`),s();return;case`salvage`:f(r.salvage(c,m),!0,`salvage`);return;case`orb`:{let e=r.useOrb(c,m,a.dataset.orb??``);i.craftNote=e.message??null,f(e,!1,`orb_success`,`orb_fail`);return}case`socket-open`:{let e=Number(a.dataset.index);i.socketPick=i.socketPick===e?null:e,s();return}case`socket-put`:{let e=r.socket(c,m,Number(a.dataset.index),a.dataset.runeInstance??``);e.ok&&(i.socketPick=null),f(e,!1,`socket`);return}case`unsocket`:f(r.unsocket(c,m,Number(a.dataset.index)),!1,`unequip`);return}},h=t=>{let n=t.target;if(!e.contains(n))return;let i=r.state;switch(n.id){case`zoneLevel`:{r.setZoneLevel(Number(n.value));let t=e.querySelector(`#zone-label`);t&&(t.textContent=String(i.zoneLevel));let a=e.querySelector(`#followLevel`);a&&(a.checked=i.followLevel);break}case`rarityExtra`:{i.rarityExtra=Number(n.value);let t=e.querySelector(`#rarity-label`);t&&(t.textContent=`+${i.rarityExtra}%`);break}case`quantityExtra`:{i.quantityExtra=Number(n.value);let t=e.querySelector(`#quantity-label`);t&&(t.textContent=`+${i.quantityExtra}%`);break}default:return}L()},v=t=>{let n=t.target;if(!e.contains(n))return;let i=r.state;switch(n.id){case`followLevel`:i.followLevel=n.checked,n.checked&&(i.zoneLevel=i.charLevel);break;case`showHints`:i.showHints=n.checked;break;case`autoNormal`:i.autoSalvage.normal=n.checked;break;case`autoMagic`:i.autoSalvage.magic=n.checked;break;case`filter-all`:case`filter-leveling`:case`filter-endgame`:case`filter-upgrades`:i.filter=n.value;break;case`zoneLevel`:case`rarityExtra`:case`quantityExtra`:break;default:return}L(),s()};return e.addEventListener(`click`,m),e.addEventListener(`input`,h),e.addEventListener(`change`,v),s(),Object.assign(()=>{e.removeEventListener(`click`,m),e.removeEventListener(`input`,h),e.removeEventListener(`change`,v),window.clearTimeout(a),L(),e.innerHTML=``},{setTab:e=>{i.tab=e,i.selected=null,i.craftOpen=!1,s()}})}var mt=`modulepreload`,ht=function(e){return`/battle-of-wellon/`+e},gt={},R=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=ht(t,n),t=s(t),t in gt)return;gt[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:mt,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},_t=`false`,vt=`false`,yt=_t===`true`,bt=vt===`true`;function xt(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u,d=async(e=!0)=>{await l,yt||u?.()};async function f(){if(`serviceWorker`in navigator){if(c=await R(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[]).then(({Workbox:e})=>new e(`/battle-of-wellon/sw.js`,{scope:`/battle-of-wellon/`,type:`classic`})).catch(e=>{s?.(e)}),!c)return;if(u=()=>{c?.messageSkipWaiting()},!bt){if(yt)c.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),c.addEventListener(`installed`,e=>{e.isUpdate||i?.()});else{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}}c.register({immediate:t}).then(e=>{o?o(`/battle-of-wellon/sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}return l=f(),d}function St(e){let t=[],n=new Set;for(let r of e.matchAll(/\{url:"([^"]+)",revision:(?:"([^"]*)"|null)\}/g)){let e=`${r[1]}|${r[2]??``}`;n.has(e)||(n.add(e),t.push({url:r[1],revision:r[2]??null}))}return t}function Ct(e,t){let n=new URL(t.url,e);return t.revision&&n.searchParams.set(`__WB_REVISION__`,t.revision),n.href}var wt=async e=>{let t=Number(e.headers.get(`content-length`));return t>0?t:(await e.clone().blob()).size};function Tt(e,t){let n=!1;return(async()=>{try{let r=(await caches.keys()).filter(e=>e.includes(`precache`)),i=await Promise.all(r.map(e=>caches.open(e))),a=new Set;for(let e of i)for(let t of await e.keys())a.add(t.url);let o=await(await fetch(e.scriptURL,{cache:`no-store`})).text(),s=new URL(e.scriptURL).href,c=St(o).map(e=>({e,key:Ct(s,e)})).filter(e=>!a.has(e.key));if(n)return;let l=new Map,u=0;await Promise.all(c.map(async e=>{try{let t=Number((await fetch(new URL(e.e.url,s).href,{method:`HEAD`,cache:`no-store`})).headers.get(`content-length`));t>0?(l.set(e.key,t),u+=t):u=null}catch{u=null}})),u===0&&(u=null);let d=new Set,f=0,p=async()=>{for(let e of await Promise.all((await caches.keys()).filter(e=>e.includes(`precache`)).map(e=>caches.open(e))))for(let t of c){if(d.has(t.key))continue;let n=await e.match(t.key);n&&(d.add(t.key),f+=l.get(t.key)??await wt(n))}t({done:f,total:u})};for(;!n&&e.state===`installing`;)await p(),await new Promise(e=>setTimeout(e,300));!n&&e.state!==`redundant`&&t({done:u??f,total:u})}catch{}})(),()=>{n=!0}}function Et(e){let t=xt({immediate:!0,onOfflineReady:e.onOfflineReady,onNeedRefresh:()=>{e.onUpdateProgress(null),e.onUpdateCheck(null),e.onNeedRefresh(()=>t(!0))},onRegisteredSW:(t,n)=>{if(n&&(kt(n),Dt(n,e)),!n||!navigator.onLine){e.onUpdateCheck(null);return}e.onUpdateCheck(`checking`);let r=window.setTimeout(()=>{n.installing||e.onUpdateCheck(null)},8e3);n.update().then(()=>{e.onUpdateCheck(n.installing?`downloading`:null)},()=>e.onUpdateCheck(null)).finally(()=>{n.installing||window.clearTimeout(r)})},onRegisterError:()=>e.onUpdateCheck(null)})}function Dt(e,t){let n=null,r=()=>{let r=e.installing;r&&navigator.serviceWorker.controller&&(n?.(),t.onUpdateCheck(`downloading`),n=Tt(r,e=>t.onUpdateProgress(e)),r.addEventListener(`statechange`,()=>{r.state===`redundant`&&(t.onUpdateProgress(null),t.onUpdateCheck(null))}))};e.addEventListener(`updatefound`,r),r()}var Ot=12e5;function kt(e){let t=Date.now(),n=()=>{!navigator.onLine||Date.now()-t<3e5||(t=Date.now(),e.update().catch(()=>{}))};window.setInterval(n,Ot),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&n()})}function At(){return window.matchMedia(`(display-mode: standalone)`).matches||navigator.standalone===!0}function jt(){let e=navigator.userAgent,t=navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1;return/iPad|iPhone|iPod/.test(e)||t}function Mt(e){window.addEventListener(`beforeinstallprompt`,t=>{t.preventDefault(),e(async()=>{await t.prompt();let{outcome:e}=await t.userChoice;return e===`accepted`})})}var Nt=null,z=new Set;function Pt(){return Nt}function Ft(e){Nt=e;for(let e of z)e()}function It(e){return z.add(e),()=>{z.delete(e)}}function Lt(){return`<div class="loading-screen" style="${w(`load-l`,`backdrops`,`loading-16x9`)}${w(`load-p`,`backdrops`,`loading-9x16`)}"><span>Loading…</span></div>`}var B=`https://gunderse.github.io/wellon-library/`;function V(e){return e<1048576?`${Math.max(0,Math.round(e/1024)).toLocaleString(`en-US`)} KB`:`${(e/1048576).toFixed(1)} MB`}var H=null,U=()=>H;async function Rt(){try{let e=await navigator.storage?.estimate?.();e&&typeof e.usage==`number`&&(H=e.usage)}catch{}return H}var W=e=>e===null?``:`${V(e)} on this device`,zt=()=>C(`icons`,`emblem`,`emblem emblem-art`)||`<img class="emblem" src="icons/emblem-256.png" width="128" height="128" alt="" />`,Bt=()=>`<div class="title-bg" style="${w(`art-l`,`backdrops`,`title-16x9`)}${w(`art-p`,`backdrops`,`title-9x16`)}"></div>`,Vt=e=>e?e.total?`Downloading an update… ${V(Math.min(e.done,e.total))} of ${V(e.total)}`:`Downloading an update… ${V(e.done)}`:`Downloading an update…`;function Ht(){return`<footer>
        <span>v1.2.0</span>
        <span class="sep">·</span>
        <span title="2026-12-24T17:48:24.131Z">build 2026-12-24</span>
        <span class="sep disk-sep"${U()===null?` hidden`:``}>·</span>
        <span class="disk-use" title="Everything this game keeps on the device: app files, cached art and music, and saves. The browser's own estimate.">${W(U())}</span>
      </footer>`}function Ut(e){Rt().then(t=>{e.querySelectorAll(`.disk-use`).forEach(e=>{e.textContent=W(t)}),e.querySelectorAll(`.disk-sep`).forEach(e=>{e.hidden=t===null})})}function Wt(e){let t=e.checking===`checking`?`Checking for updates…`:e.checking===`downloading`?Vt(e.progress):e.offline===`preparing`?`Preparing offline play…`:``;return t?`<div class="busy" role="status" aria-live="polite"><span class="spinner" aria-hidden="true"></span><span>${t}</span></div>`:``}var Gt=e=>e.update?`<div class="toast"><span>A new version is ready.</span><button class="btn btn-small" id="update-apply">Update</button></div>`:``,Kt=e=>e.checking!==null;function G(e,t){let n={preparing:`Preparing offline play…`,ready:`Ready to play offline`,preview:`Preview build (no offline mode)`,dev:`Dev mode (no service worker)`}[t.offline];e.innerHTML=`
    ${Bt()}
    <main class="title">
      <button class="btn btn-small btn-secondary mute-toggle" id="mute" aria-pressed="${y().allMuted}">Sound: ${y().allMuted?`Off`:`On`}</button>
      ${zt()}
      <h1>The Battle<br />of Wellon</h1>
      <p class="tagline">A loot-hunter's action RPG</p>

      <div class="actions">
        <button class="btn btn-primary" id="play"${Kt(t)?` disabled`:``}>Play</button>
        <a class="btn" href="#lab">Loot Lab (Debugging)</a>
        <a class="btn" href="#jukebox">Jukebox</a>
        <a class="btn" href="${B}">The Library in the Great Oak</a>
        ${t.install?`<button class="btn btn-secondary" id="install">Install</button>`:``}
      </div>

      ${t.iosHint?`<p class="hint">To install on iPhone or iPad: tap <strong>Share</strong>, then <strong>Add to Home Screen</strong>.</p>`:``}

      ${Wt(t)}
      <div class="status">
        <span class="chip" id="net" data-state="${navigator.onLine?`online`:`offline`}">${navigator.onLine?`Online`:`Offline`}</span>
        <span class="chip" data-state="${t.offline===`ready`?`ready`:``}">${n}</span>
      </div>

      ${Gt(t)}

      ${Ht()}
    </main>`,Ut(e);let r=e.querySelector(`#mute`);r?.addEventListener(`click`,()=>{let e=y();e.setAllMuted(!e.allMuted),r.textContent=`Sound: ${e.allMuted?`Off`:`On`}`,r.setAttribute(`aria-pressed`,String(e.allMuted))}),e.querySelector(`#play`)?.addEventListener(`click`,()=>t.onPlay()),e.querySelector(`#install`)?.addEventListener(`click`,()=>void t.install?.()),e.querySelector(`#update-apply`)?.addEventListener(`click`,()=>void t.update?.(),{once:!0})}function qt(e,t,n){e.innerHTML=`
    ${Bt()}
    <main class="title splash">
      ${zt()}
      <h1>The Battle<br />of Wellon</h1>
      <button class="btn btn-primary" id="enter"${n&&Kt(n)?` disabled`:``}>Tap to begin</button>
      <a class="library-link" href="${B}">← The Library in the Great Oak</a>
      ${n?Wt(n):``}
      ${n?Gt(n):``}
      ${Ht()}
    </main>`,Ut(e),e.querySelector(`#enter`)?.addEventListener(`click`,t,{once:!0}),e.querySelector(`#update-apply`)?.addEventListener(`click`,()=>void n?.update?.(),{once:!0})}function K(){let e=document.documentElement;if(!(jt()&&At())){e.style.removeProperty(`--app-h`);return}let t=window.innerHeight,n=window.innerWidth>window.innerHeight,r=window.screen,i=n?Math.min(r.width,r.height):Math.max(r.width,r.height);i>t&&i-t<=120&&(t=i),e.style.setProperty(`--app-h`,`${t}px`)}K(),window.addEventListener(`resize`,K),window.addEventListener(`orientationchange`,()=>window.setTimeout(K,200)),document.addEventListener(`visibilitychange`,K);var q=document.querySelector(`#app`);if(!q)throw Error(`#app missing`);var J={offline:`preparing`,update:null,install:null,iosHint:!1,checking:null,progress:null,onPlay:()=>{Xt()}},Y=!1,X=null,Z=null;function Jt(){let e=location.hash===`#lab`?`lab`:location.hash===`#jukebox`?`jukebox`:location.hash===`#game`?`game`:`title`;if(e!==X){if(Z?.(),Z=null,Q=!1,X=e,document.body.dataset.screen=e,e!==`title`&&(Y=!0),e===`lab`)Z=pt(q);else if(e===`jukebox`)Z=fe(q);else if(e===`game`)q.innerHTML=Lt(),R(async()=>{let{mountGame:e}=await import(`./game-CJDdOP3p.js`);return{mountGame:e}},__vite__mapDeps([0,1,2,3,4,5,6,7])).then(({mountGame:e})=>{X===`game`&&(Z=e(q))});else{Yt();let e=!1;try{e=sessionStorage.getItem(`wellon.toSlots`)===`1`,sessionStorage.removeItem(`wellon.toSlots`)}catch{}e&&Y&&Xt()}}}function Yt(){let e=y();if(e.music.setMood(`intro`,!0),Y){G(q,J);return}e.armUnlock(),qt(q,()=>{Y=!0,e.unlock(),G(q,J)},J)}var Q=!1;async function Xt(){let{renderSlots:e}=await R(async()=>{let{renderSlots:e}=await import(`./slots-DxW_Ub1p.js`);return{renderSlots:e}},__vite__mapDeps([8,2,3]));X===`title`&&(Q=!0,e(q,{onBack:()=>{Q=!1,G(q,J)},onChoose:async e=>{await d(e),Q=!1,location.hash=`#game`}}))}function $(){X===`title`&&!Q&&Yt()}window.addEventListener(`hashchange`,Jt),document.addEventListener(`visibilitychange`,()=>{X!==`game`&&y().setPaused(document.hidden)}),window.addEventListener(`online`,$),window.addEventListener(`offline`,$),Et({onOfflineReady(){J.offline=`ready`,$()},onNeedRefresh(e){J.update=e,Ft(e),$()},onUpdateProgress(e){J.progress=e,$()},onUpdateCheck(e){J.checking!==e&&(J.checking=e,$())}}),navigator.serviceWorker?.controller&&(J.offline=`ready`),At()||(jt()?J.iosHint=!0:Mt(e=>{J.install=async()=>{let t=await e();return t&&(J.install=null,$()),t},$()})),r().then(()=>Jt());export{Lt as a,R as c,Fe as d,k as f,B as i,pt as l,he as m,W as n,It as o,Se as p,Rt as r,Pt as s,U as t,ut as u};