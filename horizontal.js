const section = document.querySelector('.horizontal-section');
const track = document.querySelector('.horizontal-track');

window.addEventListener('scroll', () => {
  if (!section) return;

  const rect = section.getBoundingClientRect();
  const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);
  track.style.transform = `translateX(-${progress * 66}%)`;
});
