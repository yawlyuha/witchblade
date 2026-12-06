/* 🔔 Разбор после каждой игры — блок на вкладке «Профиль». Прячется, если на сервере выключено (AN_ENABLED). */
(()=>{
const st=document.createElement('style');st.textContent=`.anb{margin-top:14px;background:linear-gradient(160deg,#2a1640,#1f2b47);border:1px solid #bfa9f244;border-radius:16px;padding:14px}
.anb h3{margin:0 0 6px;font-size:16px}.anb p{margin:6px 0;font-size:14px}.anb .row{display:flex;gap:8px;margin-top:10px}.anb .row .btn{flex:1}.anb .ok{color:var(--win);font-weight:800}
.anb .tg{display:flex;align-items:center;justify-content:space-between;margin-top:10px;font-size:14px}.anb .sw{width:46px;height:26px;border-radius:20px;background:#ffffff22;border:0;position:relative;cursor:pointer}.anb .sw::after{content:'';position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:.2s}.anb .sw.on{background:var(--pink)}.anb .sw.on::after{left:23px}`;
document.head.appendChild(st);
const dRu=t=>new Date(t*1000).toLocaleDateString('ru-RU',{day:'numeric',month:'long'});
async function call(path,body){const r=await fetch(BOT_API+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,initData:TG&&TG.initData||''})});return r.json()}
function html(s,acc){
  const p=s.prices;
  if(s.acc&&s.acc!==acc){const can=Date.now()/1000>=s.can_change_at;
    return `<h3>🔔 Разбор после каждой игры</h3><p class="mut">Сейчас разборы приходят для профиля ${esc(s.acc)}.</p>${can?`<button class="btn" data-an="link">Присылать для этого профиля</button>`:`<p class="small mut">Сменить профиль можно с ${dRu(s.can_change_at)}.</p>`}`}
  if(!s.acc){
    return `<h3>🔔 Разбор после каждой игры</h3><p>Бот сам пришлёт оценку, плюсы, минусы и совет после каждой твоей игры.</p>
      ${s.trial_used?'':`<p class="ok">Первые ${s.trial_total} разбора — бесплатно</p>`}
      <button class="btn" data-an="link">Включить для этого профиля</button>
      <p class="small mut">Сменить профиль потом можно раз в 7 дней. В Доте должна быть включена «Общедоступная история матчей».</p>`}
  const sub=s.sub_until>0,left=s.trial_left>0;
  return `<h3>🔔 Разбор после каждой игры</h3>
    ${sub?`<p class="ok">Подписка до ${dRu(s.sub_until)}</p>`:left?`<p class="ok">Бесплатных разборов осталось: ${s.trial_left} из ${s.trial_total}</p>`:`<p>Бесплатные разборы закончились. С подпиской бот присылает разбор после каждой игры.</p>`}
    ${!sub&&!left?`<div class="row"><button class="btn" data-buy="w">⭐ ${p.w} · 7 дней</button><button class="btn" data-buy="m">⭐ ${p.m} · месяц</button></div><p class="small mut">Месяц продлевается сам, отменить можно в любой момент.</p>`:''}
    ${sub&&left===false?'':''}
    <div class="tg"><span>Присылать разборы</span><button class="sw${s.notify?' on':''}" data-an="tog" aria-label="Присылать разборы"></button></div>
    <p class="small mut">Разбор приходит через 5–20 минут после игры — столько OpenDota получает данные.</p>`;
}
async function lastGame(acc){try{const ms=await j(`${API}/players/${acc}/matches?limit=5&project=match_id&project=start_time&project=game_mode&project=lobby_type`);
  const m=(ms||[]).find(m=>m.lobby_type===7||m.game_mode===22||m.game_mode===1);return m?{id:m.match_id,t:m.start_time}:{id:'000000',t:0}}catch(e){return null}}
window.renderAnBox=async function(box,acc){
  if(!TG||!TG.initData||!acc)return;
  const el=document.createElement('div');el.className='anb';el.hidden=true;box.appendChild(el);
  let s;try{s=await call('/api/an/status',{})}catch(e){return}
  if(!s||!s.enabled)return el.remove();
  const draw=()=>{el.hidden=false;el.innerHTML=html(s,acc);
    el.querySelectorAll('[data-an="link"]').forEach(b=>b.onclick=async()=>{haptic('medium');b.disabled=true;b.textContent='Подключаем…';
      try{const r=await call('/api/an/link',{acc,base:await lastGame(acc)});if(r.error){toast(r.error);b.disabled=false;b.textContent='Попробовать ещё раз';return}s=r;draw();toast('Готово! Разбор придёт после следующей игры')}catch(e){toast('Нет связи, попробуй ещё раз');b.disabled=false}});
    el.querySelectorAll('[data-an="tog"]').forEach(b=>b.onclick=async()=>{haptic();const r=await call('/api/an/notify',{on:!s.notify});if(!r.error){s=r;draw()}});
    el.querySelectorAll('[data-buy]').forEach(b=>b.onclick=async()=>{haptic();const r=await call('/api/an/buy',{kind:b.dataset.buy});
      if(!r.link){toast(r.error||'Не получилось');return}
      if(TG.openInvoice)TG.openInvoice(r.link,async res=>{if(res==='paid'){toast('Оплачено! Спасибо ⭐');setTimeout(async()=>{s=await call('/api/an/status',{});draw()},1500)}});else TG.openTelegramLink(r.link)});
  };
  draw();
};
})();
