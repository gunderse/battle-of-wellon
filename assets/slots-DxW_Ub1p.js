import{Vt as e,b as t,n,w as r}from"./art-3n1IXAYP.js";import{r as i,t as a}from"./savedialog-CQNxrMxD.js";var o={vanguard:`Vanguard`,hunter:`Forestman`,arcanist:`Keeper`},s=e=>{let t=Math.floor((Date.now()-e)/864e5);return t<=0?`today`:t===1?`yesterday`:`${t} days ago`},c=[`Normal`,`Hard`,`Brutal`],l=(e,t,n)=>`<div class="sv-tile ${e}"><b>${n}</b><small>${t}</small></div>`;function u(e,t){if(e.empty)return`<div class="save-slot">
      <div class="sv-empty"><span class="sv-plus">+</span><div class="slot-main"><span class="slot-name">Slot ${e.slot}</span><span class="slot-sub">Empty. Begin a new hero.</span></div></div>
      <div class="slot-actions"><button class="btn btn-primary" data-slot="${e.slot}" data-do="play">New hero</button></div>
    </div>`;let r=n(`classes`,e.classId,`sv-portrait`)||`<span class="sv-portrait sv-portrait-fallback">${(o[e.classId]??`?`).slice(0,1)}</span>`,a=c[e.challenge]??`Normal`;return`<div class="save-slot has-hero">
    <div class="sv-top">
      <div class="sv-hero">${r}<div class="sv-ring" style="--p:${Math.round(e.xpFrac*100)}%" title="${Math.round(e.xpFrac*100)}% to the next level"><span><small>LV</small>${e.level}</span></div></div>
      <div class="sv-info">
        <span class="slot-name">${o[e.classId]??`Wanderer`}</span>
        <span class="slot-sub">Slot ${e.slot} · ${a} · played ${s(e.savedAt)}</span>
        <div class="sv-tiles">${l(`life`,`Life`,String(e.life))}${l(`dmg`,`Damage/s`,String(Math.round(e.dps)))}${l(`arm`,`Armour`,String(e.armour))}${l(`mana`,`Mana`,String(e.mana))}</div>
        <div class="sv-bar" title="${e.cleared} of ${i.length} zones cleared"><i style="width:${Math.round(100*e.cleared/i.length)}%"></i><span>${e.cleared}/${i.length} zones</span></div>
        <span class="slot-sub">${e.deaths} death${e.deaths===1?``:`s`}</span>
      </div>
    </div>
    <div class="slot-actions">
      <button class="btn btn-primary" data-slot="${e.slot}" data-do="play">Continue</button>
      <button class="btn btn-small ${t?`btn-danger`:``}" data-slot="${e.slot}" data-do="delete">${t?`Tap again to erase`:`Erase`}</button>
    </div>
  </div>`}async function d(n,i){let o=0,s=async()=>{n.innerHTML=`<main class="title">
      <section class="save-slots" aria-label="Save slots">
        <h2>Choose your save</h2>
        ${(await r()).map(e=>u(e,o===e.slot)).join(``)}
        <button class="btn" data-do="transfer">Move to another device</button>
        <button class="btn btn-secondary" data-do="back">Back</button>
      </section>
    </main>`};await s(),n.onclick=async r=>{let c=r.target.closest(`[data-do]`);if(!c)return;let l=c.dataset.do,u=Number(c.dataset.slot??0);if(l===`back`){n.onclick=null,i.onBack();return}if(l===`transfer`){a({onClose:()=>void s()});return}if(!(u<1||u>3)){if(l===`delete`){if(o!==u){o=u,await s();return}o=0,await t(u),e().play(`ui_tab`),await s();return}l===`play`&&(n.onclick=null,await i.onChoose(u))}}}export{d as renderSlots};