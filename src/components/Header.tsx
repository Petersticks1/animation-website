import { useState } from 'react';

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'About Us', href: '#about' },
  { label: 'Shop', href: '#menu' },
  { label: 'Pages', href: '#' },
  { label: 'Blog', href: '#' },
  { label: 'Contact Us', href: '#contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Offcanvas Area */}
      <div className="fix-area">
        <div className={`offcanvas__info${menuOpen ? ' info-open' : ''}`}>
          <div className="offcanvas__wrapper">
            <div className="offcanvas__content">
              <div className="offcanvas__top mb-5 d-flex justify-content-between align-items-center">
                <div className="offcanvas__logo">
                  <a href="#">
                    <img src="/assets/img/logo/logo.svg" alt="logo-img" />
                  </a>
                </div>
                <div className="offcanvas__close">
                  <button onClick={() => setMenuOpen(false)}>
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              </div>
              <p className="text d-none d-lg-block">
                This involves interactions between a business and its customers. It's about meeting customers'
                needs and resolving their problems. Effective customer service is crucial.
              </p>
              <div className="offcanvas-gallery-area d-none d-xl-block">
                <div className="offcanvas-gallery-items">
                  {['01','02','03'].map(n => (
                    <a key={n} href={`/assets/img/header/${n}.jpg`} className="offcanvas-image img-popup">
                      <img src={`/assets/img/header/${n}.jpg`} alt="gallery-img" />
                    </a>
                  ))}
                </div>
                <div className="offcanvas-gallery-items">
                  {['04','05','06'].map(n => (
                    <a key={n} href={`/assets/img/header/${n}.jpg`} className="offcanvas-image img-popup">
                      <img src={`/assets/img/header/${n}.jpg`} alt="gallery-img" />
                    </a>
                  ))}
                </div>
              </div>
              <div className="mobile-menu fix mb-3"></div>
              <div className="offcanvas__contact">
                <h4>Contact Info</h4>
                <ul>
                  <li className="d-flex align-items-center">
                    <div className="offcanvas__contact-icon"><i className="fal fa-map-marker-alt"></i></div>
                    <div className="offcanvas__contact-text"><a href="#">Main Street, Melbourne, Australia</a></div>
                  </li>
                  <li className="d-flex align-items-center">
                    <div className="offcanvas__contact-icon mr-15"><i className="fal fa-envelope"></i></div>
                    <div className="offcanvas__contact-text"><a href="mailto:info@fresheat.com">info@fresheat.com</a></div>
                  </li>
                  <li className="d-flex align-items-center">
                    <div className="offcanvas__contact-icon mr-15"><i className="fal fa-clock"></i></div>
                    <div className="offcanvas__contact-text"><a href="#">Mon-Friday, 09am - 05pm</a></div>
                  </li>
                  <li className="d-flex align-items-center">
                    <div className="offcanvas__contact-icon mr-15"><i className="far fa-phone"></i></div>
                    <div className="offcanvas__contact-text"><a href="tel:+11002345909">+11002345909</a></div>
                  </li>
                </ul>
                <div className="header-button mt-4">
                  <a href="#menu" className="theme-btn">
                    <span className="button-content-wrapper d-flex align-items-center justify-content-center">
                      <span className="button-icon"><i className="fa-sharp fa-regular fa-cart-shopping bg-transparent text-white me-2"></i></span>
                      <span className="button-text">ORDER NOW</span>
                    </span>
                  </a>
                </div>
                <div className="social-icon d-flex align-items-center">
                  <a href="#"><i className="fab fa-facebook-f"></i></a>
                  <a href="#"><i className="fab fa-twitter"></i></a>
                  <a href="#"><i className="fab fa-youtube"></i></a>
                  <a href="#"><i className="fab fa-linkedin-in"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`offcanvas__overlay${menuOpen ? ' overlay-open' : ''}`} onClick={() => setMenuOpen(false)}></div>

      {/* Header */}
      <header className="header-section-2">
        <div className="black-bg"></div>
        <div className="red-bg"></div>
        <div className="container-fluid">
          <div className="main-header-wrapper-2">
            <div className="logo-image">
              <a href="#">
                <img src="/assets/img/logo/logoWhite.svg" alt="img" />
              </a>
            </div>
            <div className="main-header-items">
              <div className="header-top-wrapper-2">
                <div className="text-white top-text">
                  Welcome To <span className="text-theme-color2">Fresheat</span> Fast Food &amp; Restaurant
                </div>
                <div className="text-white top-text">
                  <i className="fa-solid fa-location-dot me-3"></i> Rd. Santa Ana, Illinois 85486, United States
                </div>
                <div className="social-icon d-flex align-items-center">
                  <div className="text-white pe-2 top-text">
                    <i className="fa-solid fa-user me-3"></i> Login / Register
                  </div>
                  <span className="text-white top-text">Follow Us:</span>
                  <a href="#"><i className="fab fa-facebook-f"></i></a>
                  <a href="#"><i className="fab fa-twitter"></i></a>
                  <a href="#"><i className="fab fa-youtube"></i></a>
                  <a href="#"><i className="fab fa-linkedin-in"></i></a>
                </div>
              </div>
              <div id="header-sticky" className="header-2">
                <div className="mega-menu-wrapper">
                  <div className="header-main">
                    <div className="logo">
                      <a href="#" className="header-logo">
                        <img src="/assets/img/logo/logo.svg" alt="logo-img" />
                      </a>
                    </div>
                    <div className="header-left">
                      <div className="mean__menu-wrapper">
                        <div className="main-menu">
                          <nav id="mobile-menu">
                            <ul>
                              {navLinks.map((l) => (
                                <li key={l.label}>
                                  <a href={l.href}>{l.label}</a>
                                </li>
                              ))}
                            </ul>
                          </nav>
                        </div>
                      </div>
                    </div>
                    <div className="header-right d-flex justify-content-end align-items-center">
                      <a href="#" className="search-trigger search-icon"><i className="fal fa-search"></i></a>
                      <a className="theme-btn" href="#menu">
                        ORDER NOW <i className="fa-sharp fa-regular fa-arrow-right"></i>
                      </a>
                      <div className="header__hamburger d-xl-block my-auto">
                        <div className="sidebar__toggle" onClick={() => setMenuOpen(true)}>
                          <i className="fas fa-bars"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Search Area */}
      <div className="search-wrap">
        <div className="search-inner">
          <i className="fas fa-times search-close" id="search-close"></i>
          <div className="search-cell">
            <form method="get">
              <div className="search-field-holder">
                <input type="search" className="main-search-input" placeholder="Search..." />
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
