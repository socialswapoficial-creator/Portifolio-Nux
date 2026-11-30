const backgroundVideo = document.querySelector('.page-backdrop video');
const mobileScreen = matchMedia('(max-width: 650px)');
const reducedVideoMotion = matchMedia('(prefers-reduced-motion: reduce)');

function playBackground() {
  if (backgroundVideo.paused && backgroundVideo.hasAttribute('src')
    && !document.hidden && !reducedVideoMotion.matches) {
    backgroundVideo.play().catch(() => {});
  }
}

function updateBackgroundVideo() {
  const version = mobileScreen.matches ? 'mobile' : 'pc';
  backgroundVideo.poster = 'assets/nux-fundo-' + version + '.webp';
  if (reducedVideoMotion.matches) {
    backgroundVideo.pause();
    if (backgroundVideo.hasAttribute('src')) {
      backgroundVideo.removeAttribute('src');
      backgroundVideo.load();
    }
    return;
  }

  const source = 'assets/nux-fundo-' + version + '.mp4';
  if (backgroundVideo.getAttribute('src') !== source) {
    backgroundVideo.muted = true;
    backgroundVideo.src = source;
    backgroundVideo.load();
  }
  playBackground();
}

mobileScreen.addEventListener('change', updateBackgroundVideo);
reducedVideoMotion.addEventListener('change', updateBackgroundVideo);
backgroundVideo.addEventListener('canplay', playBackground);
document.addEventListener('visibilitychange', playBackground);
window.addEventListener('pageshow', playBackground);
document.addEventListener('touchend', playBackground, { passive: true });
document.addEventListener('click', playBackground);
updateBackgroundVideo();
