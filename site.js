/* site.js
   Small header extras: today's date in the build line, and the nav item for
   the section you're reading lit up like a selected menu entry. */
(function () {
  var date = document.getElementById('build-date');
  if (date) {
    var d = new Date();
    date.textContent = d.toLocaleString('en-US', { month: 'long' }).toUpperCase() + ' ' + d.getDate() + ', ' + d.getFullYear();
  }

  var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav a'));
  if (!links.length || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (a) { a.classList.toggle('on', a.hash === '#' + entry.target.id); });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  links.forEach(function (a) {
    var section = document.getElementById(a.hash.slice(1));
    if (section) io.observe(section);
  });
})();
