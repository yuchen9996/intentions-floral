// Home stage: the photos dissolve from one to the next on their own.
(function () {
  var layers = document.querySelectorAll('.stage .layer');
  if (layers.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var current = 0;
  setInterval(function () {
    layers[current].classList.remove('is-active');
    current = (current + 1) % layers.length;
    layers[current].classList.add('is-active');
  }, 4500);
})();
