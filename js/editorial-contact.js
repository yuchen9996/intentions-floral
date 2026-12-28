// Inquiry form: sends through Formspree and shows the result without leaving the page.
(function () {
  var form = document.querySelector('.talk-form');
  if (!form) return;
  var status = form.querySelector('.form-status');
  var button = form.querySelector('button[type="submit"]');
  form.dataset.ready = 'true';

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    button.disabled = true;
    status.textContent = 'Sending\u2026';
    fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
      .then(function (response) {
        if (!response.ok) throw new Error('Request failed');
        form.reset();
        status.textContent = 'Thank you! Your message is on its way, and we\u2019ll be in touch soon.';
      })
      .catch(function () {
        status.textContent = 'Sorry, that didn\u2019t send. Please email hello@intentionsfloral.com or text (413) 461-8023.';
      })
      .then(function () { button.disabled = false; });
  });
})();
