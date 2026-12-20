// 책 열람기: .viewer-open[data-dir][data-count] 를 누르면 전체 화면으로 한 쪽씩 넘겨 본다.
// ← → 키, 스와이프, 아래 슬라이더로 이동. Esc 로 닫는다.
(() => {
  const btn = document.querySelector('.viewer-open');
  if (!btn) return;
  const dir = btn.dataset.dir, n = +btn.dataset.count, v = btn.dataset.v || '';
  const src = (i) => `${dir}${String(i).padStart(2, '0')}.jpg?v=${v}`;
  const L = JSON.parse(btn.dataset.labels);
  const box = document.createElement('div');
  box.className = 'viewer'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', btn.dataset.title);
  box.innerHTML = `<div class="vw-top"><span class="vw-t">${btn.dataset.title}</span><span class="vw-n"></span><button class="vw-x" type="button" aria-label="${L.close}">✕</button></div>
    <div class="vw-stage"><button class="vw-p" type="button" aria-label="${L.prev}">‹</button><img alt=""><button class="vw-f" type="button" aria-label="${L.next}">›</button></div>
    <input class="vw-s" type="range" min="1" max="${n}" value="1" aria-label="${L.page}">`;
  document.body.appendChild(box);
  const img = box.querySelector('img'), num = box.querySelector('.vw-n'), sl = box.querySelector('.vw-s');
  let cur = 1, last = null;
  const pre = (i) => { if (i >= 1 && i <= n) new Image().src = src(i); };
  const go = (i) => {
    cur = Math.min(n, Math.max(1, i));
    img.src = src(cur); num.textContent = `${cur} / ${n}`; sl.value = cur;
    pre(cur + 1); pre(cur - 1); pre(cur + 2);
  };
  const open = (e) => { e.preventDefault(); last = document.activeElement; box.hidden = false; document.documentElement.classList.add('vw-on'); go(cur); box.querySelector('.vw-x').focus(); };
  const close = () => { box.hidden = true; document.documentElement.classList.remove('vw-on'); last && last.focus(); };
  btn.addEventListener('click', open);
  document.querySelectorAll('.viewer-go').forEach((a) => a.addEventListener('click', open));
  box.querySelector('.vw-x').addEventListener('click', close);
  box.querySelector('.vw-p').addEventListener('click', () => go(cur - 1));
  box.querySelector('.vw-f').addEventListener('click', () => go(cur + 1));
  sl.addEventListener('input', () => go(+sl.value));
  addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') go(cur + 1);
    else if (e.key === 'ArrowLeft') go(cur - 1);
  });
  let x0 = null;
  img.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  img.addEventListener('touchend', (e) => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
  });
})();
