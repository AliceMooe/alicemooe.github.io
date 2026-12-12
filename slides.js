(() => {
  const deck = document.querySelector('.deck');
  if (!deck) return;
  const slides = Array.from(deck.querySelectorAll('.deck-slide'));
  const prev = deck.querySelector('.deck-prev');
  const next = deck.querySelector('.deck-next');
  const count = deck.querySelector('.deck-count');
  const nav = deck.querySelector('.deck-nav');
  let index = 0;
  function show(target) {
    index = Math.max(0, Math.min(slides.length - 1, target));
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    count.textContent = 'Slide ' + (index + 1) + ' of ' + slides.length + ': ' + slides[index].querySelector('h2').textContent;
    prev.setAttribute('aria-disabled', String(index === 0));
    next.setAttribute('aria-disabled', String(index === slides.length - 1));
  }
  prev.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  nav.hidden = false;
  show(0);
})();
