document.addEventListener('DOMContentLoaded', function () {
  var items = document.querySelectorAll('section, .review, .card');
  items.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(25px)';
    el.style.transition = 'opacity .7s ease, transform .7s ease';
  });
  function show(el) {
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  }
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          show(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    items.forEach(function (el) { observer.observe(el); });
  } else {
    items.forEach(show);
  }
  setTimeout(function () { items.forEach(show); }, 2500);
});
