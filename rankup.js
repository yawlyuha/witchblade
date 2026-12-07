/* «До следующего ранга» — общий модуль для сайта и мини-приложения.
   Пользователь вводит свой ММР (он виден только в самой игре), а мы считаем,
   сколько ММР и побед до следующей звезды и медали, и сколько игр уйдёт при его винрейте в рейтинге.
   Таблица (декабрь 2026, данные сообщества — Valve её не публикует): звезда до Властелина 5 = 154 ММР,
   у Божества = 200 ММР, Титан с 5620. */
(()=>{
const NAMES=['','Рекрут','Страж','Рыцарь','Герой','Легенда','Властелин','Божество','Титан'];
const GEN=['','Рекрута','Стража','Рыцаря','Героя','Легенды','Властелина','Божества','Титана'];
const IMM=5620;
const start=(m,s)=>m>=8?IMM:m===7?4620+(s-1)*200:(m-1)*770+(s-1)*154;
function rankOf(mmr){
  if(mmr>=IMM)return {m:8,s:0};
  if(mmr>=4620)return {m:7,s:Math.min(5,Math.floor((mmr-4620)/200)+1)};
  const m=Math.min(6,Math.floor(mmr/770)+1);return {m,s:Math.min(5,Math.floor((mmr-(m-1)*770)/154)+1)};
}
const label=r=>r.m===8?'Титан':`${NAMES[r.m]} ${r.s}`;
const labelG=r=>r.m===8?'Титана':`${GEN[r.m]} ${r.s}`;
const nextStar=r=>r.m===8?null:r.s<5?{m:r.m,s:r.s+1}:r.m===7?{m:8,s:0}:{m:r.m+1,s:1};
const nextMedal=r=>r.m>=8?null:r.m===7?{m:8,s:0}:{m:r.m+1,s:1};
const fmt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const pl=(n,a,b,c)=>{n=Math.abs(n)%100;const n1=n%10;return n>10&&n<20?c:n1>1&&n1<5?b:n1===1?a:c};
const CSS=`.ru{margin-top:14px;border-radius:16px;padding:16px;background:rgba(255,255,255,.05);border:1px solid rgba(191,169,242,.25);color:inherit;font-family:inherit}
.ru h3{margin:0 0 4px;font-size:17px}.ru .ru-s{font-size:13px;opacity:.72;margin:0}
.ru form{display:flex;gap:8px;margin-top:12px}.ru input{flex:1;min-width:0;padding:12px 14px;border-radius:12px;border:1px solid rgba(191,169,242,.35);background:rgba(0,0,0,.25);color:inherit;font:700 16px inherit}
.ru button{border:0;border-radius:12px;padding:0 16px;min-height:44px;font:800 14px inherit;cursor:pointer;background:#f72585;color:#fff}
.ru .ru-g{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.ru .ru-c{border-radius:12px;padding:12px;background:rgba(0,0,0,.22)}
.ru .ru-c small{display:block;font-size:11.5px;font-weight:800;letter-spacing:.06em;opacity:.65;text-transform:uppercase}.ru .ru-c b{display:block;font-size:22px;margin-top:4px}.ru .ru-c span{font-size:13px;opacity:.8}
.ru .ru-bar{height:10px;border-radius:10px;background:rgba(255,255,255,.1);overflow:hidden;margin:12px 0 4px}.ru .ru-bar i{display:block;height:100%;background:linear-gradient(90deg,#f72585,#ffd166)}
.ru .ru-row{display:flex;justify-content:space-between;font-size:12.5px;opacity:.75}
.ru .ru-n{margin-top:10px;font-size:13.5px;line-height:1.45}.ru .ru-w{color:#ff9f1c}.ru .ru-ok{color:#3ee08a}
.ru details{margin-top:10px;font-size:13px}.ru summary{cursor:pointer;opacity:.75}.ru .ru-set{display:flex;gap:8px;margin-top:8px}.ru .ru-set label{flex:1;font-size:12px;opacity:.85}.ru .ru-set input{width:100%;margin-top:4px;font-size:14px;padding:9px 10px}
.ru .ru-edit{background:none;color:inherit;opacity:.7;padding:0;min-height:auto;font-size:13px;text-decoration:underline}
html[data-theme=light] .ru{background:#fff;border-color:#e3dcf5}html[data-theme=light] .ru .ru-c{background:#f5f2fb}html[data-theme=light] .ru input{background:#fff}`;
let cssDone=false;
const KEY=id=>'wb_mmr_'+id;
const load=id=>{try{return JSON.parse(localStorage.getItem(KEY(id))||'null')}catch(e){return null}};
const save=(id,v)=>{try{localStorage.setItem(KEY(id),JSON.stringify(v))}catch(e){}};
async function wr(id,api){
  try{const r=await fetch(`${api}/players/${id}/wl?lobby_type=7&limit=50`);const j=await r.json();const n=(j.win||0)+(j.lose||0);return n?{n,wr:j.win/n}:{n:0,wr:null}}catch(e){return {n:0,wr:null}}
}
function calc(mmr,gain,loss,W){
  const cur=rankOf(mmr),ns=nextStar(cur),nm=nextMedal(cur);
  const toS=ns?start(ns.m,ns.s)-mmr:0,toM=nm?start(nm.m,nm.s)-mmr:0;
  const p=W.wr!=null&&W.n>=5?W.wr:null;
  const per=p!=null?p*gain-(1-p)*loss:null;
  const need=loss/(gain+loss);
  const games=d=>per>0?Math.ceil(d/per):null;
  const lo=cur.m===8?IMM:start(cur.m,1),hi=nm?start(nm.m,nm.s):IMM;
  return {cur,ns,nm,toS,toM,wS:Math.ceil(toS/gain),wM:Math.ceil(toM/gain),gS:games(toS),gM:games(toM),p,per,need,prog:cur.m===8?100:Math.max(0,Math.min(100,(mmr-lo)/(hi-lo)*100))};
}
function html(st,c,W,tierTxt){
  if(st.mmr==null)return `<h3>📈 До следующего ранга</h3><p class="ru-s">Впиши ММР — он виден только в самой игре, в профиле. Посчитаем, сколько ММР и побед до следующей звезды и медали.</p>
    <form data-ru="f"><input inputmode="numeric" pattern="[0-9]*" placeholder="Например, 3420" aria-label="Мой ММР" value=""><button>Посчитать</button></form>`;
  if(c.cur.m===8)return `<h3>📈 До следующего ранга</h3><p class="ru-n ru-ok">${fmt(st.mmr)} ММР — это уже Титан. Дальше только место в таблице лидеров.</p><button type="button" class="ru-edit" data-ru="e">Изменить ММР</button>`;
  const g=x=>x==null?'—':`~${fmt(x)}`;
  let note='';
  if(c.p==null)note=`<p class="ru-n">Мало игр в рейтинге за последнее время — посчитали только победы подряд.</p>`;
  else if(c.per<=0)note=`<p class="ru-n ru-w">Твой винрейт в рейтинге за последние ${W.n} ${pl(W.n,'игру','игры','игр')} — ${Math.round(c.p*100)}%. На таком винрейте рейтинг не растёт: нужно выигрывать больше ${Math.ceil(c.need*100)}% игр.</p>`;
  else note=`<p class="ru-n">Твой винрейт в рейтинге за последние ${W.n} ${pl(W.n,'игру','игры','игр')} — <b>${Math.round(c.p*100)}%</b>. В среднем это +${(Math.round(c.per*10)/10).toString().replace('.',',')} ММР за игру.</p>`;
  const tt=tierTxt&&tierTxt.replace(/ #\d+$/,''),mism=tt&&tt!==label(c.cur)?`<p class="ru-n ru-w">По медали в Доте это ${tt}, а ${fmt(st.mmr)} ММР — это ${label(c.cur)}. Проверь число: медаль в профиле обновляется не сразу.</p>`:'';
  return `<h3>📈 До следующего ранга</h3><p class="ru-s">${fmt(st.mmr)} ММР · ${label(c.cur)} <button type="button" class="ru-edit" data-ru="e">изменить</button></p>
    <div class="ru-bar"><i style="width:${c.prog.toFixed(1)}%"></i></div><div class="ru-row"><span>${NAMES[c.cur.m]} 1</span><span>${c.nm?label(c.nm):''}</span></div>
    <div class="ru-g">
      <div class="ru-c"><small>До ${esc(labelG(c.ns))}</small><b>${fmt(c.toS)} ММР</b><span>${fmt(c.wS)} ${pl(c.wS,'победа','победы','побед')} подряд<br>или ${g(c.gS)} ${c.gS==null?'':pl(c.gS,'игра','игры','игр')} при твоём винрейте</span></div>
      <div class="ru-c"><small>До ${esc(labelG(c.nm))}</small><b>${fmt(c.toM)} ММР</b><span>${fmt(c.wM)} ${pl(c.wM,'победа','победы','побед')} подряд<br>или ${g(c.gM)} ${c.gM==null?'':pl(c.gM,'игра','игры','игр')} при твоём винрейте</span></div>
    </div>${note}${mism}
    <details><summary>Сколько ММР дают за игру (сейчас +${st.gain} / −${st.loss})</summary><div class="ru-set">
      <label>За победу<input data-ru="g" inputmode="numeric" value="${st.gain}"></label><label>За поражение<input data-ru="l" inputmode="numeric" value="${st.loss}"></label></div>
      <p class="ru-s" style="margin-top:6px">Обычно ±25. С лета на низких рангах за победу часто дают больше — посмотри в игре свои последние катки и поправь.</p></details>
    <p class="ru-s" style="margin-top:8px">Пороги рангов — по данным сообщества, Valve их не публикует. Расчёт примерный.</p>`;
}
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
window.RankUp={
  /* el — контейнер; id — account_id; tierTxt — медаль из профиля, например «Легенда 4»; api — адрес OpenDota */
  async mount(el,{id,tierTxt,api='https://api.opendota.com/api'}){
    if(!el||!id||id==='demo')return;
    if(!cssDone){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);cssDone=true}
    const box=document.createElement('div');box.className='ru';el.appendChild(box);
    const saved=load(id)||{};const st={mmr:saved.mmr??null,gain:saved.gain||25,loss:saved.loss||25};
    let W={n:0,wr:null},wrDone=false;
    const draw=()=>{const c=st.mmr!=null?calc(st.mmr,st.gain,st.loss,W):null;box.innerHTML=html(st,c,W,tierTxt);
      const f=box.querySelector('[data-ru="f"]');if(f){const i=f.querySelector('input');f.onsubmit=e=>{e.preventDefault();const v=parseInt(i.value.replace(/\D/g,''),10);if(!(v>=0&&v<=15000)){i.focus();return}st.mmr=v;save(id,st);if(!wrDone)getW();draw()}}
      const ed=box.querySelector('[data-ru="e"]');if(ed)ed.onclick=()=>{st.mmr=null;draw();const i=box.querySelector('input');if(i)i.focus()};
      [['g','gain'],['l','loss']].forEach(([k,f])=>{const i=box.querySelector(`[data-ru="${k}"]`);if(i)i.onchange=()=>{const v=parseInt(i.value,10);if(v>=1&&v<=100){st[f]=v;save(id,st);draw();box.querySelector('details').open=true}}})};
    const getW=async()=>{wrDone=true;W=await wr(id,api);if(st.mmr!=null)draw()};
    draw();if(st.mmr!=null)getW();
  },
  _calc:calc,_rankOf:rankOf
};
})();
