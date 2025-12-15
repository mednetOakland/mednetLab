// Inject shared header and footer without network requests (works with file://)
// Run immediately so other scripts can find the injected DOM.
  const headerHTML = `
<header id="header" class="header sticky-top">

  <div class="topbar d-flex align-items-center">
    <div class="container d-flex justify-content-center justify-content-md-between">
      <div class="contact-info d-flex align-items-center">
        <i class="bi bi-envelope d-flex align-items-center"><a href="mailto:info@oaklandsystems.net">info@oaklandsystems.net</a></i>
        <i class="bi bi-phone d-flex align-items-center ms-4"><span>+91 7276066609</span></i>
      </div>
      <div class="social-links d-none d-md-flex align-items-center">
        <a href="https://x.com/MEDNETLabs2010" target="_blank" class="twitter"><i class="bi bi-twitter-x"></i></a>
        <a href="https://www.instagram.com/mednetlabs/" target="_blank" class="instagram"><i class="bi bi-instagram"></i></a>
        <a href="https://www.linkedin.com/company/9339570/admin/page-posts/published/" target="_blank" class="linkedin"><i class="bi bi-linkedin"></i></a>
        <a href="https://www.youtube.com/@MEDNETLabs" target="_blank" class="youtube"><i class="bi bi-youtube"></i></a>
      </div>
    </div>
  </div><!-- End Top Bar -->

  <div class="branding d-flex align-items-center">

    <div class="container position-relative d-flex align-items-center justify-content-between">
      <a href="index.html" class="logo d-flex align-items-center me-auto">
        <!-- Uncomment the line below if you also wish to use an image logo -->
        <!-- <img src="assets/img/logo.png" alt=""> -->
        <h1 class="sitename"><img src="assets/img/mednetLabs_logo.png"></h1>
      </a>

      <nav id="navmenu" class="navmenu">
        <ul>
          <li><a href="index.html" class="active">Home<br></a></li>
          <li><a href="index.html#about">About</a></li>
          <li><a href="index.html#solutions">Solutions</a></li>
          <li><a href="index.html#clients">Clients</a></li>
          <li style="display:none !important;"><a href="index.html#departments">Departments</a></li>
          <li><a href="index.html#team">Team</a></li>
          <li><a href="index.html#career">Career</a></li>
          <li style="display:none !important;"><a href="index.html#faq">Faqs</a></li>
          <li class="dropdown" style="display:none !important;"><a href="#"><span>Dropdown</span> <i class="bi bi-chevron-down toggle-dropdown"></i></a>
            <ul>
              <li><a href="#">Dropdown 1</a></li>
              <li class="dropdown"><a href="#"><span>Deep Dropdown</span> <i class="bi bi-chevron-down toggle-dropdown"></i></a>
                <ul>
                  <li><a href="#">Deep Dropdown 1</a></li>
                  <li><a href="#">Deep Dropdown 2</a></li>
                  <li><a href="#">Deep Dropdown 3</a></li>
                  <li><a href="#">Deep Dropdown 4</a></li>
                  <li><a href="#">Deep Dropdown 5</a></li>
                </ul>
              </li>
              <li><a href="#">Dropdown 2</a></li>
              <li><a href="#">Dropdown 3</a></li>
              <li><a href="#">Dropdown 4</a></li>
            </ul>
          </li>
          <li><a href="index.html#contact">Contact</a></li>
        </ul>
        <i class="mobile-nav-toggle d-xl-none bi bi-list"></i>
      </nav>

      <a class="cta-btn d-none d-sm-block" href="#appointment" style="display:none !important;">Make an Appointment</a>
      <a class="cta-btn d-none d-sm-block" href="book-demo.html">Book a demo</a>

    </div>

  </div>

</header>`;

  const footerHTML = `
<footer id="footer" class="footer light-background">

  <div class="container footer-top">
    <div class="row gy-4">
      <div class="col-lg-4 col-md-6 footer-about">
        <a href="index.html" class="logo d-flex align-items-center">
          <span class="sitename"><img src="assets/img/mednetLabs_logo.png"></span>
        </a>
        <div class="footer-contact pt-3">
          <p>Adisun Trade Centre, 38, 3rd Floor, Ambazari Layout, Nagpur, Maharashtra 440033</p>
          <p class="mt-3"><strong>Phone:</strong> <span>+91 7276066609</span></p>
          <p><strong>Email:</strong> <span>info@oaklandsystems.net</span></p>
        </div>
        <div class="social-links d-flex mt-4">
          <a href="https://x.com/MEDNETLabs2010" target="_blank"><i class="bi bi-twitter-x"></i></a>
          <a href="https://www.instagram.com/mednetlabs/" target="_blank"><i class="bi bi-instagram"></i></a>
          <a href="https://www.linkedin.com/company/9339570/admin/page-posts/published/" target="_blank"><i class="bi bi-linkedin"></i></a>
          <a href="https://www.youtube.com/@MEDNETLabs" target="_blank"><i class="bi bi-youtube"></i></a>
        </div>
      </div>

      <div class="col-lg-2 col-md-3 footer-links">
        <h4>Company</h4>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="index.html#about">About us</a></li>
          <li><a href="index.html#solutions">Solutions</a></li>
          <li><a href="index.html#career">Career</a></li>
          <li><a href="privacy-policy.html">Privacy policy</a></li>
        </ul>
      </div>

      <div class="col-lg-2 col-md-3 footer-links">
        <h4>Our Services</h4>
        <ul>
          <li><a href="hims-more.html">HIMS</a></li>
          <li><a href="telemedicine-platform-more.html">Telemedicine Platform</a></li>
          <li><a href="adv-data-analytics-more.html">Advanced Data Analytics</a></li>
          <li><a href="elc-medical-records-more.html">EMR</a></li>
          <li><a href="mob-health-apps-more.html">Mobile Health Apps</a></li>
          <li><a href="lab-info-system-more.html">LIS</a></li>
        </ul>
      </div>

      <div class="col-lg-2 col-md-3 footer-links">
        <h4>India</h4>
        <ul>
          <li><a>Nagpur - Head Office</a></li>
          <li><a>New Delhi</a></li>
          <li><a>Mumbai</a></li>
          <li><a>Kolkata</a></li>
          <li><a>Bengaluru</a></li>
          <li><a>Guwahati</a></li>
        </ul>
      </div>

      <div class="col-lg-2 col-md-3 footer-links">
        <h4>USA</h4>
        <ul>
          <li><a href="#">California</a></li>
          <li><a href="#">Arizona</a></li>
        </ul>
        <br>
        <h4>UAE</h4>
        <ul>
          <li><a href="#">Doha</a></li>
          <li><a href="#">Dubai</a></li>
        </ul>
      </div>

      <div class="col-lg-12 col-md-3 mednet-labs-brochure" style="margin: 0px;">
          <a href="eBrochure/e-brochure.pdf" target="_blank" rel="noopener noreferrer">
              <i class="fas fa-file-pdf"></i>Company Brochure
          </a>
          <a href="eBrochure/e-brochure-oncology.pdf" target="_blank" rel="noopener noreferrer">
              <i class="fas fa-file-pdf"></i>Oncology Brochure
          </a>
      </div>

    </div>
  </div>

  <div class="container copyright text-center mt-4">
    <p>© <span>Copyright</span> <strong class="px-1 sitename">Mednetlabs</strong> <span>All Rights Reserved</span></p>
    <div class="credits" style="display:none;">
      <!-- All the links in the footer should remain intact. -->
      <!-- You can delete the links only if you've purchased the pro version. -->
      <!-- Licensing information: https://bootstrapmade.com/license/ -->
      <!-- Purchase the pro version with working PHP/AJAX contact form: [buy-url] -->
      Designed by <a href="https://bootstrapmade.com/">BootstrapMade</a> Distributed by <a href=“https://themewagon.com>ThemeWagon</a>
    </div>
  </div>

</footer>`;

  const headerTarget = document.querySelector('[data-include="header"]');
  if (headerTarget) headerTarget.outerHTML = headerHTML;

  const footerTarget = document.querySelector('[data-include="footer"]');
  if (footerTarget) footerTarget.outerHTML = footerHTML;


