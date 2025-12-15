// Load all common JS files in sequence so order is preserved on file:// too
(function() {
  const scriptsInOrder = [
    'assets/vendor/bootstrap/js/bootstrap.bundle.min.js',
    'assets/vendor/php-email-form/validate.js',
    'assets/vendor/aos/aos.js',
    'assets/vendor/glightbox/js/glightbox.min.js',
    'assets/vendor/purecounter/purecounter_vanilla.js',
    'assets/vendor/swiper/swiper-bundle.min.js',
    // Inject shared header/footer before main.js runs
    'assets/js/shared-layout.js',
    // Finally app main
    'assets/js/main.js'
  ];

  function loadSequentially(index) {
    if (index >= scriptsInOrder.length) return;
    const script = document.createElement('script');
    script.src = scriptsInOrder[index];
    script.onload = () => loadSequentially(index + 1);
    script.onerror = () => console.error('Failed loading', scriptsInOrder[index]);
    document.head.appendChild(script);
  }

  loadSequentially(0);
})();






