/* Décor « sapin de Noël » (09/12/2026) : activé par "decor":"sapin" dans prochain.json (ou atelier.json).
   Deux beaux sapins sur les côtés, étoiles blanches qui scintillent dans les branches, neige douce.
   Les photos ne sont jamais touchées. Pour revenir au décor arc-en-ciel : enlever la ligne "decor" du fichier .json. */
window.__sapin = function () {
  const css = document.createElement('style');
  css.textContent = `
  body.sapin{background:linear-gradient(180deg,#bfe3ff 0%,#eaf6ff 45%,#fff6dc 78%,#ffe3c8 100%) fixed}
  body.sapin .soleil,body.sapin .arc{display:none}
  .arbre{position:fixed;bottom:0;z-index:0;pointer-events:none;height:min(96vh,860px,max(300px,calc((100vw - 760px) / 1.05)));width:auto}
  .arbre.g{left:-1vw}.arbre.d{right:-1vw;transform:scaleX(-1)}
  @media (max-width:900px){.arbre{opacity:.5;height:70vh}}
  .scint-sapin{position:fixed;z-index:0;pointer-events:none;color:#fff;text-shadow:0 0 4px #fff,0 0 12px #fff,0 0 22px #fff,0 0 3px #4f9bea;animation:scint 2.4s ease-in-out infinite}
  .neige{position:fixed;top:-10px;z-index:0;pointer-events:none;color:#fff;text-shadow:0 0 4px #9fcfff;animation:chute linear infinite}
  @keyframes chute{to{transform:translateY(108vh) translateX(30px)}}`;
  document.head.appendChild(css); document.body.classList.add('sapin');
  const svg = `<svg class="arbre ARB" viewBox="0 0 400 760" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMinYMax meet">
  <defs><linearGradient id="vert" x1="0" x2="1"><stop offset="0" stop-color="#0f5a36"/><stop offset=".5" stop-color="#1f8a4f"/><stop offset="1" stop-color="#0d4a2c"/></linearGradient>
  <radialGradient id="or"><stop offset="0" stop-color="#fff6b0"/><stop offset="1" stop-color="#e0a82e"/></radialGradient></defs>
  <rect x="180" y="650" width="40" height="110" rx="6" fill="#7a4a24"/>
  ${[[640,330],[540,290],[440,250],[340,205],[240,160],[150,115]].map(([y,w],i)=>`<path d="M200 ${y-125+i*5} L${200-w/2} ${y} Q${200-w/4} ${y+22} 200 ${y+12} Q${200+w/4} ${y+22} ${200+w/2} ${y} Z" fill="url(#vert)" stroke="#0a3a22" stroke-width="2"/>`).join('')}
  <path d="M60 535 Q200 590 340 535" stroke="#f6d36a" stroke-width="5" fill="none" stroke-dasharray="2 12" stroke-linecap="round"/>
  <path d="M95 420 Q200 470 305 420" stroke="#f6d36a" stroke-width="5" fill="none" stroke-dasharray="2 12" stroke-linecap="round"/>
  <path d="M120 310 Q200 350 280 310" stroke="#f6d36a" stroke-width="5" fill="none" stroke-dasharray="2 12" stroke-linecap="round"/>
  ${[[110,560,'#d83a3a'],[290,545,'#f6c95c'],[200,590,'#d83a3a'],[150,455,'#f6c95c'],[255,440,'#d83a3a'],[200,360,'#f6c95c'],[150,330,'#d83a3a'],[240,255,'#d83a3a'],[190,205,'#f6c95c'],[215,160,'#d83a3a']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="9" fill="${c}" stroke="#fff6" stroke-width="1.5"/><circle cx="${x-3}" cy="${y-3}" r="2.5" fill="#fff"/>`).join('')}
  <path d="M200 40 l9 26 28 1 -22 17 8 27 -23 -16 -23 16 8 -27 -22 -17 28 -1 z" fill="url(#or)" stroke="#c98d1d" stroke-width="2"/></svg>`;
  document.body.insertAdjacentHTML('afterbegin', svg.replace('ARB', 'g') + svg.replace('ARB', 'd').replace(/id="vert"/g,'id="vert2"').replace(/url\(#vert\)/g,'url(#vert2)').replace(/id="or"/g,'id="or2"').replace(/url\(#or\)/g,'url(#or2)'));
  // étoiles blanches qui scintillent dans les branches (zone des sapins, de chaque côté)
  const place = () => { document.querySelectorAll('.scint-sapin').forEach(e => e.remove());
    const el = document.querySelector('.arbre.g'), H = el.getBoundingClientRect().height, L = H * 400 / 760, bas = innerHeight;
    for (let c = 0; c < 2; c++) for (let i = 0; i < 26; i++) {
      const ty = Math.random(), larg = .15 + ty * .75;                      // plus large vers le bas
      const x = (.5 + (Math.random() - .5) * larg) * L, y = bas - H + (.12 + ty * .72) * H;
      const e = document.createElement('div'); e.className = 'scint-sapin'; e.textContent = '✦';
      e.style.cssText += `${c ? 'right' : 'left'}:${x - 6}px;top:${y}px;font-size:${9 + Math.random() * 16}px;animation-delay:${Math.random() * 3}s;animation-duration:${1.6 + Math.random() * 2}s`;
      document.body.appendChild(e); } };
  place(); addEventListener('resize', place);
  for (let i = 0; i < 28; i++) { const f = document.createElement('div'); f.className = 'neige'; f.textContent = '❄';
    f.style.cssText += `left:${Math.random() * 100}vw;font-size:${8 + Math.random() * 12}px;opacity:${.5 + Math.random() * .5};animation-duration:${9 + Math.random() * 12}s;animation-delay:-${Math.random() * 15}s`; document.body.appendChild(f); }
};
