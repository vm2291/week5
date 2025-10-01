// Simplified rain speed toggle for inline SVG raindrops
document.addEventListener('DOMContentLoaded', () => {
  const svg = document.querySelector('svg');
  const drops = document.querySelectorAll('.raindrop');
  const viewHeight = 600; // from viewBox height
  const bottomPadding = 120; // keep drops above plants
  const travel = viewHeight - bottomPadding; // travel distance

  drops.forEach(d => {
    const delay = (Math.random() * 5).toFixed(2); // up to 5s for more variation
    d.style.animationDelay = `${delay}s`;
    d.style.setProperty('--drop-distance', travel + 'px');
  });

  let fast = false;
  function speedOn() {
    if (!fast) { document.body.classList.add('fast'); fast = true; }
  }
  function speedOff() {
    if (fast) { document.body.classList.remove('fast'); fast = false; }
  }

  document.addEventListener('keydown', e => {
    if (e.code === 'Space') { e.preventDefault(); speedOn(); }
  });
  document.addEventListener('keyup', e => {
    if (e.code === 'Space') { e.preventDefault(); speedOff(); }
  });

  // Touch support: hold finger anywhere to speed up
  window.addEventListener('touchstart', speedOn, { passive:false });
  window.addEventListener('touchend', speedOff, { passive:false });
});