/* ⚔️ Сравнение двух игроков — как на сайте, плюс закреплённые пары */
(()=>{
const CSS=`
.cseg{display:flex;gap:4px;background:#0e1526;border-radius:12px;padding:4px;margin-top:10px}.cseg button{flex:1;border:0;background:none;color:var(--mut);font:800 13px Manrope;padding:8px 0;border-radius:9px;cursor:pointer}.cseg button.on{background:var(--pink);color:#fff}
.cvs{text-align:center;font:400 18px 'Russo One';color:var(--pink2);margin:8px 0}
.cfav{display:flex;gap:6px;overflow-x:auto;margin-top:8px;padding-bottom:2px}.cfav button{flex:none;display:flex;align-items:center;gap:6px;border:1px solid #ffffff1f;background:#0e1526;color:var(--tx);border-radius:20px;padding:4px 10px 4px 4px;font:700 12.5px Manrope;cursor:pointer}.cfav img{width:24px;height:24px;border-radius:50%;object-fit:cover}
.duel{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center;margin-top:14px}
.dc{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 8px;text-align:center;min-width:0}.dc.win{border-color:#ffd77a88;box-shadow:0 0 22px #ffd77a22}
.dc img.av{width:54px;height:54px;border-radius:50%;object-fit:cover;border:2px solid var(--lav)}.dc .o{font:400 34px/1 'Russo One';color:#ffd77a;margin-top:6px}.dc .o small{display:block;font:800 10px Manrope;color:var(--mut);letter-spacing:.05em}
.dc .n{font-weight:800;font-size:13.5px;margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dc .r{font-size:11.5px;color:var(--mut)}
.dsc{text-align:center}.dsc span{display:block;font:400 13px 'Russo One';color:var(--mut)}.dsc b{font:400 26px 'Russo One';color:var(--pink2)}
.verd{text-align:center;font-weight:800;font-size:16px;margin:12px 0 6px}
.ct{width:100%;border-collapse:separate;border-spacing:0 5px}.ct td,.ct th{padding:8px 6px;background:#0e1526;font-size:13px}.ct th{color:var(--mut);font-weight:700;font-size:12px;text-align:center}
.ct td{width:34%;text-align:center}.ct td b{display:block;font:400 18px 'Russo One'}.ct td small{color:var(--mut);font-size:11px}.ct tr td:first-child{border-radius:10px 0 0 10px}.ct tr td:last-child{border-radius:0 10px 10px 0}
.ct tr.a td:first-child b,.ct tr.b td:last-child b{color:var(--win)}.ct tr.info td b{font-size:15px;color:var(--tx)}
.tgr{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.tgr .st b{font-size:17px}
.pin{display:flex;align-items:center;gap:8px;background:#0e1526;border:1px solid #ffffff14;border-radius:12px;padding:8px 10px;margin-bottom:6px;cursor:pointer}.pin img{width:30px;height:30px;border-radius:50%;object-fit:cover;flex:none;background:#1f2b47}
.pin .t{flex:1;min-width:0}.pin .t b{display:block;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pin .t small{color:var(--mut);font-size:11.5px}.pin .x{border:0;background:none;color:var(--mut);font-size:16px;padding:4px 6px;cursor:pointer}`;
const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

const YEAR=new Date().getFullYear();
const PER={year:['Год','за '+YEAR+' год',null],month:['Месяц','за месяц',30],week:['Неделя','за неделю',7],d3:['3 дня','за 3 дня',3]};
function range(k){const now=Date.now()/1000,P=PER[k];
  if(!P[2]){const from=new Date(YEAR,0,1).getTime()/1000;return{from,to:now+60,api:Math.max(1,Math.ceil((now-from)/86400)+1)}}
  const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-(P[2]-1));return{from:d.getTime()/1000,to:now+60,api:P[2]+1}}
const lin=(v,a,b)=>Math.round(Math.max(30,Math.min(99,40+(v-a)/(b-a)*55)));
const okMode=m=>m.lobby_type===7||m.game_mode===22||m.game_mode===1;
const PJ=['match_id','hero_id','start_time','duration','player_slot','radiant_win','kills','deaths','assists','game_mode','lobby_type','gold_per_min','hero_damage'].map(p=>'project='+p).join('&');

let per='month',pins=null,last=null,busy=false;
const pkey=(a,b,p)=>`${a}-${b}-${p}`;
async function loadPins(){if(!pins)pins=await getJ('pins',[]);return pins}
const savePins=()=>setJ('pins',pins);

async function resolveId(raw,who){
  const r=parseInput(raw);if(!r)throw new Error(`Не понял профиль ${who}. Вставь Friend ID или ссылку.`);
  if(r.id)return r.id;
  if(r.vanity){const id=await resolveVanity(r.name);if(id)return id}
  const res=await j(`${API}/search?q=${encodeURIComponent(r.name)}`);
  const ex=(res||[]).find(p=>String(p.personaname).toLowerCase()===r.name.toLowerCase());
  if(ex)return String(ex.account_id);
  throw new Error(`Не нашли точно «${r.name}» (${who}). Надёжнее вставить Friend ID.`);
}
async function load(id,R){
  const [pr,ms]=await Promise.all([j(`${API}/players/${id}`),j(`${API}/players/${id}/matches?date=${R.api}&significant=0&${PJ}`)]);
  if(!pr||!pr.profile)throw new Error(`Профиль ${id} не найден или скрыт. В Доте нужна «Общедоступная история матчей».`);
  return {pr,ms:(ms||[]).filter(m=>m.start_time>=R.from&&m.start_time<R.to&&okMode(m))};
}
function stats(ms){
  const n=ms.length;if(!n)return null;let k=0,d=0,a=0,w=0,secs=0,gS=0,gN=0,hd=0,ht=0;const pool=new Set();
  for(const m of ms){k+=m.kills||0;d+=m.deaths||0;a+=m.assists||0;secs+=m.duration||0;pool.add(m.hero_id);
    if((m.player_slot<128)===m.radiant_win)w++;if(m.gold_per_min){gS+=m.gold_per_min;gN++}if(m.hero_damage&&m.duration){hd+=m.hero_damage;ht+=m.duration}}
  const gpm=gN?gS/gN:0,dpm=ht?hd/(ht/60):0,wr=w/n*100;
  const at=[
    ['Фарм',gpm?lin(gpm,300,720):lin((k+a)/n,6,26),gpm?Math.round(gpm)+' зол./мин':''],
    ['Убийства',lin(k/n,2,12),(k/n).toFixed(1)+' за игру'],
    ['Выживаемость',lin(-(d/n),-10,-2),(d/n).toFixed(1)+' смертей'],
    ['Игра на команду',lin(a/n,4,20),(a/n).toFixed(1)+' ассистов'],
    ['Урон',dpm?lin(dpm,300,1100):lin(k/n,2,12),dpm?Math.round(dpm)+' в мин':''],
    ['Победы',lin(wr,40,60),wr.toFixed(1)+'%']];
  return {n,w,hours:secs/3600,pool:pool.size,at,ovr:Math.round(at.reduce((s,x)=>s+x[1],0)/at.length)};
}
async function together(a,b,R){
  const q=`date=${R.api}&significant=0&project=match_id&project=player_slot&project=radiant_win&project=start_time&project=game_mode&project=lobby_type`;
  const [ma,mb]=await Promise.all([j(`${API}/players/${a}/matches?included_account_id=${b}&${q}`),j(`${API}/players/${b}/matches?included_account_id=${a}&${q}`)]);
  const sb=new Map((mb||[]).map(m=>[m.match_id,m.player_slot]));let same=0,sw=0,vs=0,aw=0;
  for(const m of ma||[]){if(m.start_time<R.from||m.start_time>=R.to||!sb.has(m.match_id)||!okMode(m))continue;
    const ra=m.player_slot<128,rb=sb.get(m.match_id)<128,win=ra===!!m.radiant_win;if(ra===rb){same++;if(win)sw++}else{vs++;if(win)aw++}}
  return {same,sw,vs,aw};
}

function formHTML(){
  const fav=(FAV||[]).filter(f=>f.id!==String(ME||''));
  return `<div class="card"><form id="cf">
    <label class="small mut">Ты</label><input id="c1" autocomplete="off" placeholder="Friend ID, ссылка или ник" value="${esc(ME||'')}">
    <div class="cvs">VS</div>
    <label class="small mut">Друг</label><input id="c2" autocomplete="off" placeholder="Friend ID, ссылка или ник">
    ${fav.length?`<div class="cfav">${fav.map(f=>`<button type="button" data-f="${esc(f.id)}">${f.a?`<img src="${esc(safeUrl(f.a))}" alt="">`:''}${esc(f.n||f.id)}</button>`).join('')}</div>`:''}
    <div class="cseg">${Object.entries(PER).map(([k,v])=>`<button type="button" data-p="${k}" class="${k===per?'on':''}">${v[0]}</button>`).join('')}</div>
    <button class="btn" style="margin-top:12px">Сравнить</button><div class="err" id="cerr"></div>
  </form></div><div id="cout"></div>`;
}
function pinsHTML(){
  if(!pins||!pins.length)return '';
  return `<h2>📌 Закреплённые</h2>${pins.map(p=>`<div class="pin" data-k="${esc(pkey(p.a,p.b,p.p))}">${p.aa?`<img src="${esc(safeUrl(p.aa))}" alt="">`:'<span style="font-size:20px">⚔️</span>'}${p.ba?`<img src="${esc(safeUrl(p.ba))}" alt="" style="margin-left:-14px;border:2px solid #0e1526">`:''}<div class="t"><b>${esc(p.an)} vs ${esc(p.bn)}</b><small>${esc(PER[p.p][1])}${p.s?` · последний счёт ${esc(p.s)}`:''}</small></div><button class="x" data-un="${esc(pkey(p.a,p.b,p.p))}" title="Открепить">✕</button></div>`).join('')}`;
}
function resHTML(r){
  const {A,B,sa,sb,tg,p}=r;const na=esc(A.pr.profile.personaname||'Игрок 1'),nb=esc(B.pr.profile.personaname||'Игрок 2');
  let wa=0,wb=0;
  const rows=sa.at.map(([l,va,xa],i)=>{const [,vb,xb]=sb.at[i];let c='';if(va>vb){wa++;c='a'}else if(vb>va){wb++;c='b'}
    return `<tr class="${c}"><td><b>${va}</b><small>${esc(xa)}</small></td><th>${l}</th><td><b>${vb}</b><small>${esc(xb)}</small></td></tr>`}).join('')
    +[['Каток',sa.n,sb.n],['Часов',Math.round(sa.hours),Math.round(sb.hours)],['Героев',sa.pool,sb.pool]].map(([l,x,y])=>`<tr class="info"><td><b>${x}</b></td><th>${l}</th><td><b>${y}</b></td></tr>`).join('');
  const aw=wa!==wb?wa>wb:sa.ovr!==sb.ovr?sa.ovr>sb.ovr:null;
  r.score=`${wa}:${wb}`;
  const verdict=aw===null?'Ничья. Вы стоите друг друга.':`${aw?na:nb} тащит. ${aw?nb:na}, без обид.`;
  const card=(X,s,win)=>{const rk=rankInfo(X.pr);return `<div class="dc${win?' win':''}">${X.pr.profile.avatarfull?`<img class="av" src="${esc(safeUrl(X.pr.profile.avatarfull))}" alt="" onerror="this.remove()">`:''}<div class="o">${s.ovr}<small>РЕЙТИНГ</small></div><div class="n">${esc(X.pr.profile.personaname||'Игрок')}</div><div class="r">${rk?esc(rk.txt):'Ранг скрыт'}</div></div>`};
  const pinned=pins.some(x=>pkey(x.a,x.b,x.p)===pkey(r.a,r.b,p));
  const T=tg?`<h2>Вместе</h2><div class="tgr"><div class="st"><b>${tg.same}</b><span>${plural(tg.same,'катка','катки','каток')} в одной команде</span></div><div class="st"><b>${tg.same?Math.round(tg.sw/tg.same*100)+'%':'—'}</b><span>винрейт вместе</span></div><div class="st"><b>${tg.vs?`${tg.aw}:${tg.vs-tg.aw}`:'—'}</b><span>${tg.vs?'друг против друга':'против не играли'}</span></div></div>
    ${tg.same>=3?`<p class="small mut" style="text-align:center">${tg.sw/tg.same>=.55?'Вместе вы сила, играйте в стаке почаще.':tg.sw/tg.same<=.45?'Вместе не клеится. Может, дело в пиках?':'Вместе играете ровно, как и в соло.'}</p>`:''}`:'';
  return `<div class="duel">${card(A,sa,aw===true)}<div class="dsc"><span>VS</span><b>${wa}:${wb}</b></div>${card(B,sb,aw===false)}</div>
    <div class="verd">${verdict}</div>
    <table class="ct"><tr><th>${na}</th><th>${esc(PER[p][1])}</th><th>${nb}</th></tr>${rows}</table>
    <p class="small mut" style="text-align:center;margin:4px 0 0">Счёт — по 6 характеристикам. Только рейтинг и All Pick, без ивентов и турбо.</p>
    ${T}
    <div class="row" style="margin-top:12px"><button class="btn" id="cpin">${pinned?'📌 Открепить':'📌 Закрепить'}</button><button class="btn alt" id="cswap">⇄ Поменять</button></div>`;
}
async function run(a0,b0,p){
  if(busy)return;const E=$('#cerr'),O=$('#cout');E.textContent='';busy=true;O.innerHTML=loading('Ищем оба профиля…');
  try{
    const [a,b]=await Promise.all([resolveId(a0,'игрока'),resolveId(b0,'друга')]);
    if(a===b)throw new Error('Это один и тот же профиль. Вставь ID друга во второе поле.');
    O.innerHTML=loading('Тянем матчи обоих…');
    const R=range(p);
    const [A,B,tg]=await Promise.all([load(a,R),load(b,R),together(a,b,R).catch(()=>null)]);
    const sa=stats(A.ms),sb=stats(B.ms);
    if(!sa||!sb)throw new Error(`У игрока ${!sa?A.pr.profile.personaname:B.pr.profile.personaname} нет игр в рейтинге или All Pick ${PER[p][1]}. Выбери период побольше.`);
    last={a,b,A,B,sa,sb,tg,p};
    if(cur!=='cmp')return;
    O.innerHTML=resHTML(last);
    const pi=pins.find(x=>pkey(x.a,x.b,x.p)===pkey(a,b,p));if(pi){pi.s=last.score;pi.an=A.pr.profile.personaname||pi.an;pi.bn=B.pr.profile.personaname||pi.bn;savePins();const pb=$('#cpins');if(pb){pb.innerHTML=pinsHTML();bindPins()}}
    $('#cpin').onclick=togglePin;
    $('#cswap').onclick=()=>{haptic();$('#c1').value=b;$('#c2').value=a;run(b,a,p)};
    O.scrollIntoView({behavior:'smooth',block:'start'});
  }catch(e){O.innerHTML='';E.textContent=e.message}
  finally{busy=false}
}
async function togglePin(){
  if(!last)return;haptic('medium');const k=pkey(last.a,last.b,last.p),i=pins.findIndex(x=>pkey(x.a,x.b,x.p)===k);
  if(i>=0){pins.splice(i,1);toast('Открепили')}
  else{pins.unshift({a:last.a,b:last.b,p:last.p,an:String(last.A.pr.profile.personaname||'Игрок').slice(0,30),bn:String(last.B.pr.profile.personaname||'Игрок').slice(0,30),aa:safeUrl(last.A.pr.profile.avatar||'').slice(0,160),ba:safeUrl(last.B.pr.profile.avatar||'').slice(0,160),s:last.score});pins=pins.slice(0,6);toast('Закрепили 📌 — теперь сравнение в один тап')}
  await savePins();$('#cpin').textContent=i>=0?'📌 Закрепить':'📌 Открепить';const pb=$('#cpins');pb.innerHTML=pinsHTML();bindPins();
}
function bindPins(){
  const pb=$('#cpins');if(!pb)return;
  pb.querySelectorAll('[data-un]').forEach(x=>x.onclick=async e=>{e.stopPropagation();haptic();pins=pins.filter(p=>pkey(p.a,p.b,p.p)!==x.dataset.un);await savePins();pb.innerHTML=pinsHTML();bindPins();toast('Открепили')});
  pb.querySelectorAll('.pin').forEach(x=>x.onclick=()=>{haptic();const p=pins.find(q=>pkey(q.a,q.b,q.p)===x.dataset.k);if(!p)return;
    per=p.p;$('#c1').value=p.a;$('#c2').value=p.b;document.querySelectorAll('#cf [data-p]').forEach(b=>b.classList.toggle('on',b.dataset.p===per));run(p.a,p.b,p.p)});
}
window.renderCompare=async function(){
  const box=$('#t-cmp');await loadPins();
  box.innerHTML=`<h2>⚔️ Сравнение</h2><p class="small mut" style="margin-top:-4px">Ты против друга: 6 характеристик, кто тащит и как вы играете вместе. Закрепи пару — и сравнивай в один тап.</p><div id="cpins">${pinsHTML()}</div>${formHTML()}`;
  bindPins();
  box.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{haptic();$('#c2').value=b.dataset.f});
  box.querySelectorAll('#cf [data-p]').forEach(b=>b.onclick=()=>{haptic();per=b.dataset.p;box.querySelectorAll('#cf [data-p]').forEach(x=>x.classList.toggle('on',x===b))});
  $('#cf').onsubmit=e=>{e.preventDefault();$('#c1').blur();$('#c2').blur();run($('#c1').value,$('#c2').value,per)};
  if(last&&last.p===per){$('#c1').value=last.a;$('#c2').value=last.b;$('#cout').innerHTML=resHTML(last);$('#cpin').onclick=togglePin;$('#cswap').onclick=()=>{haptic();$('#c1').value=last.b;$('#c2').value=last.a;run(last.b,last.a,last.p)}}
};
window.compareWith=function(id){show('cmp');setTimeout(()=>{const c2=$('#c2');if(c2){c2.value=id;if(ME)run(ME,id,per);else $('#c1').focus()}},50)};
})();
