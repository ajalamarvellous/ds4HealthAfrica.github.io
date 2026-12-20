/* DS4Health 2027: solid navbar on scroll + mobile menu. No dependencies. */
(function () {
  var nav = document.getElementById('nav');
  var toggle = document.getElementById('nav-toggle');
  if (!nav) return;

  function onScroll() {
    nav.classList.toggle('is-solid', window.scrollY > 24);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
})();
