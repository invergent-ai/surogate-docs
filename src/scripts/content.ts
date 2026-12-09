// Behaviour for the blocks rehype-blocks builds, loaded once per page from PageTitle.astro.

// A link into a collapsed FAQ answer or release opens it, on load and on every later #hash change.
const openTarget = () => {
  const id = decodeURIComponent(location.hash.slice(1));
  let el = id ? document.getElementById(id) : null;
  for (; el; el = el.parentElement) if (el instanceof HTMLDetailsElement) el.open = true;
};
openTarget();
addEventListener('hashchange', openTarget);

// Tap a screenshot to see it full size. One <dialog> per page; any tap or Escape closes it.
const shots = document.querySelectorAll<HTMLImageElement>('.sl-markdown-content figure:not(.diagram) img');
if (shots.length) {
  const view = document.createElement('dialog');
  view.className = 'shot-view';
  const big = view.appendChild(document.createElement('img'));
  document.body.appendChild(view);
  view.addEventListener('click', () => view.close());
  for (const img of shots) {
    img.classList.add('zoomable');
    img.addEventListener('click', () => {
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      view.showModal();
    });
  }
}
