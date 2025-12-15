// Inject common <link> tags into <head> to keep pages DRY
(function() {
  const head = document.getElementsByTagName('head')[0];

  const links = [
    // Google Fonts
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&family=Raleway:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap' },
    // Vendor CSS
    { rel: 'stylesheet', href: 'assets/vendor/bootstrap/css/bootstrap.min.css' },
    { rel: 'stylesheet', href: 'assets/vendor/bootstrap-icons/bootstrap-icons.css' },
    { rel: 'stylesheet', href: 'assets/vendor/aos/aos.css' },
    { rel: 'stylesheet', href: 'assets/vendor/fontawesome-free/css/all.min.css' },
    { rel: 'stylesheet', href: 'assets/vendor/glightbox/css/glightbox.min.css' },
    { rel: 'stylesheet', href: 'assets/vendor/swiper/swiper-bundle.min.css' },
    // Main CSS
    { rel: 'stylesheet', href: 'assets/css/main.css' }
  ];

  links.forEach(({ rel, href, crossorigin }) => {
    const link = document.createElement('link');
    link.rel = rel;
    link.href = href;
    if (crossorigin) link.crossOrigin = crossorigin;
    head.appendChild(link);
  });
})();






