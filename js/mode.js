/* Shared "vs Bot / 2 Players" chooser. Exposes window.Mode. */
(function(){
  const css=`
  .mode-ov{position:fixed;inset:0;z-index:60;display:none;place-items:center;background:rgba(8,9,16,.82);backdrop-filter:blur(6px);padding:16px}
  .mode-ov.show{display:grid}
  .mode-card{background:var(--panel);border:1px solid var(--line);border-radius:22px;padding:26px 24px 22px;width:min(100%,460px);text-align:center;animation:pop .25s ease-out}
  .mode-card h2{margin:0 0 4px;font-size:26px}
  .mode-card>p{margin:0 0 18px;color:var(--muted)}
  .mode-opts{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .mode-opt{appearance:none;border:2px solid var(--line);background:var(--panel2);color:var(--ink);border-radius:18px;padding:18px 10px 16px;font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px;transition:border-color .15s,transform .15s}
  .mode-opt:hover,.mode-opt:focus-visible{border-color:#6a73a8;transform:translateY(-2px);outline:none}
  .mode-opt.last{border-color:#4a5180}
  .mode-opt b{font-size:18px}.mode-opt span{color:var(--muted);font-size:13px}
  .mode-opt svg{width:64px;height:64px}
  .mode-lvl{display:flex;gap:6px;align-items:center;justify-content:center;margin-top:16px;color:var(--muted);font-size:14px;font-weight:700}
  .mode-lvl button{appearance:none;border:1px solid var(--line);background:var(--panel2);color:var(--ink);border-radius:999px;padding:6px 14px;font:inherit;font-weight:700;cursor:pointer}
  .mode-lvl button.on{background:var(--p2);border-color:var(--p2);color:#0d0e19}
  .mode-x{display:block;margin:14px auto 0;background:none;border:0;color:var(--muted);font:inherit;cursor:pointer;text-decoration:underline}
  .top-actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}`;
  const BOT='<svg viewBox="0 0 64 64"><line x1="32" y1="6" x2="32" y2="14" stroke="#3ad1ff" stroke-width="3"/><circle cx="32" cy="6" r="4" fill="#3ad1ff"/><rect x="10" y="14" width="44" height="36" rx="12" fill="#3ad1ff"/><rect x="16" y="22" width="32" height="18" rx="8" fill="#0d0e19"/><circle cx="25" cy="31" r="4" fill="#3ad1ff"/><circle cx="39" cy="31" r="4" fill="#3ad1ff"/><rect x="22" y="52" width="20" height="6" rx="3" fill="#1f86a8"/></svg>';
  const FRIENDS='<svg viewBox="0 0 64 64"><circle cx="22" cy="22" r="9" fill="#ff5d73"/><path d="M6 52c0-10 7-17 16-17s16 7 16 17z" fill="#ff5d73"/><circle cx="43" cy="22" r="9" fill="#3ad1ff"/><path d="M27 52c0-10 7-17 16-17s16 7 16 17z" fill="#3ad1ff"/></svg>';
  let saved={};try{saved=JSON.parse(localStorage.getItem('duelMode')||'{}')}catch(e){}
  const M=window.Mode={bot:false,level:saved.level==='easy'?'easy':'hard',chosen:false,
    name(p){return M.bot&&p===2?'Bot':'Player '+p},
    init(opts){M.opts=opts||{};build();open()}};
  function build(){
    const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    const title=(document.querySelector('.top h1')||{}).textContent||'Choose a mode';
    const ov=document.createElement('div');ov.className='mode-ov';
    ov.innerHTML=`<div class="mode-card" role="dialog" aria-modal="true" aria-label="Choose who to play against">
      <h2></h2><p>Who are you playing against?</p>
      <div class="mode-opts">
        <button class="mode-opt" data-m="bot">${BOT}<b>vs Bot</b><span>You play as Player 1</span></button>
        <button class="mode-opt" data-m="friend">${FRIENDS}<b>2 Players</b><span>Share this screen</span></button>
      </div>
      <div class="mode-lvl">Bot level <button data-l="easy">Easy</button><button data-l="hard">Hard</button></div>
      <button class="mode-x" hidden>Keep playing</button></div>`;
    ov.querySelector('h2').textContent=title;
    document.body.appendChild(ov);M.ov=ov;
    if(saved.bot!==undefined)ov.querySelector(`[data-m="${saved.bot?'bot':'friend'}"]`).classList.add('last');
    ov.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{M.level=b.dataset.l;paintLvl()});
    ov.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{b.blur();choose(b.dataset.m==='bot')});
    ov.querySelector('.mode-x').onclick=close;
    addEventListener('keydown',e=>{if(e.key==='Escape'&&M.chosen&&ov.classList.contains('show'))close()});
    const btn=document.createElement('button');btn.className='btn';btn.type='button';btn.onclick=()=>{btn.blur();open()};M.btn=btn;
    const r=document.getElementById('restart');
    if(r){const w=document.createElement('div');w.className='top-actions';r.replaceWith(w);w.append(btn,r)}
    paintLvl();label();
  }
  function paintLvl(){M.ov.querySelectorAll('[data-l]').forEach(b=>b.classList.toggle('on',b.dataset.l===M.level))}
  function label(){M.btn.textContent=M.chosen?(M.bot?`vs Bot · ${M.level==='hard'?'Hard':'Easy'}`:'2 Players'):'Mode'}
  function open(){M.ov.querySelector('.mode-x').hidden=!M.chosen;M.ov.classList.add('show');setTimeout(()=>M.ov.querySelector('.mode-opt').focus(),50)}
  function close(){M.ov.classList.remove('show')}
  function choose(bot){
    M.bot=bot;M.chosen=true;try{localStorage.setItem('duelMode',JSON.stringify({bot,level:M.level}))}catch(e){}
    document.querySelectorAll('.n2').forEach(e=>e.textContent=bot?'Bot':'Player 2');
    label();close();
    M.ov.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('last',(b.dataset.m==='bot')===bot));
    if(M.opts.onStart)M.opts.onStart();
  }
})();
