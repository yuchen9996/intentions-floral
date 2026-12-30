// Home stage: the photos dissolve from one to the next on their own.
(function () {
  var layers = document.querySelectorAll('.stage .layer');
  if (layers.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var current = 0;
  function next() {
    layers[current].classList.remove('is-active');
    current = (current + 1) % layers.length;
    layers[current].classList.add('is-active');
    wait();
  }
  // The opening photo stays 3 seconds; the others stay 4.5.
  function wait() {
    setTimeout(next, current === 0 ? 3000 : 4500);
  }
  wait();
})();
