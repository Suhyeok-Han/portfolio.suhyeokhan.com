// 좌측 안내도(Index) 접기·펴기. 상태는 다음 페이지에도 이어진다.
(() => {
  const root = document.documentElement;
  const btn = document.querySelector('.side-toggle');
  if (!btn) return;
  const small = matchMedia('(max-width: 900px)');
  // 좁은 화면에서는 처음엔 접어 둔다(펼치면 본문 위로 덮는다)
  if (small.matches && localStorage.getItem('side') === null) root.classList.add('side-closed');
  const sync = () => btn.setAttribute('aria-expanded', String(!root.classList.contains('side-closed')));
  sync();
  btn.addEventListener('click', () => {
    root.classList.toggle('side-closed');
    try { localStorage.setItem('side', root.classList.contains('side-closed') ? 'closed' : 'open'); } catch {}
    sync();
  });
})();
