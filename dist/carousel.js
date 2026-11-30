const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const lightbox = document.querySelector('#lightbox');

for (const track of document.querySelectorAll('.carousel-track')) {
  let visible = false;
  let touching = false;
  let previousTime = null;
  let position = track.scrollLeft;
  let direction = 1;
  let frame = null;

  function animate(time) {
    frame = null;
    if (!visible || reducedMotion.matches || document.hidden) {
      previousTime = null;
      return;
    }

    if (!touching && !track.matches(':hover, :focus-within') && !lightbox.open) {
      const end = track.scrollWidth - track.clientWidth;
      if (Math.abs(position - track.scrollLeft) > 1) position = track.scrollLeft;
      if (position >= end) direction = -1;
      if (position <= 0) direction = 1;

      const elapsed = previousTime === null ? 0 : Math.min(time - previousTime, 40);
      position = Math.max(0, Math.min(end, position + direction * elapsed * 0.022));
      track.scrollLeft = position;
    }

    previousTime = time;
    frame = requestAnimationFrame(animate);
  }

  function start() {
    if (frame === null && visible && !reducedMotion.matches && !document.hidden) {
      frame = requestAnimationFrame(animate);
    }
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    start();
  }).observe(track);
  reducedMotion.addEventListener('change', start);
  document.addEventListener('visibilitychange', start);
  track.addEventListener('touchstart', () => { touching = true; }, { passive: true });
  track.addEventListener('touchend', event => { touching = event.touches.length > 0; });
  track.addEventListener('touchcancel', () => { touching = false; });
}
