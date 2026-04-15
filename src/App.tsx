import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Offers } from './components/Offers';
import { About } from './components/About';
import { PopularDeals } from './components/PopularDeals';
import { CtaBanner } from './components/CtaBanner';
import { Categories } from './components/Categories';
import { FoodMenu } from './components/FoodMenu';
import { Chefs } from './components/Chefs';
import { AppDownload } from './components/AppDownload';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

declare global {
  interface Window {
    WOW: any;
    $: any;
    jQuery: any;
    Swiper: any;
  }
}

function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Wait a beat for scripts to load, then init plugins
    const timer = setTimeout(() => {
      setLoaded(true);
      // Re-init WOW Animations after React renders
      if (typeof window.WOW !== 'undefined') {
        new window.WOW({ live: false }).init();
      }
      // Re-init Swiper instances
      initSwipers();
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  function initSwipers() {
    if (typeof window.Swiper === 'undefined') return;

    // Banner slider
    new window.Swiper('.banner2-slider', {
      loop: true,
      slidesPerView: 1,
      autoplay: { delay: 5000, disableOnInteraction: false },
      navigation: { nextEl: '.arrow-next2', prevEl: '.arrow-prev2' },
      pagination: { el: '.pagination-class2', clickable: true },
    });

    // Popular dishes slider
    new window.Swiper('.popularDishesSliderOne', {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 24,
      autoplay: { delay: 3000 },
      breakpoints: {
        576: { slidesPerView: 2 },
        768: { slidesPerView: 3 },
        1200: { slidesPerView: 4 },
      },
    });

    // Testimonial slider
    new window.Swiper('.testimonialSliderTwo', {
      loop: true,
      slidesPerView: 1,
      navigation: { nextEl: '.arrow-next', prevEl: '.arrow-prev' },
    });
  }

  return (
    <div className="bg-color2">
      {/* Preloader */}
      {!loaded && (
        <div id="preloader" className="preloader">
          <div className="animation-preloader">
            <div className="spinner"></div>
            <div className="txt-loading">
              {['F','R','E','S','H','E','A','T'].map((l, i) => (
                <span key={i} data-text-preloader={l} className="letters-loading">{l}</span>
              ))}
            </div>
            <p className="text-center">Loading</p>
          </div>
          <div className="loader">
            <div className="row">
              <div className="col-3 loader-section section-left"><div className="bg"></div></div>
              <div className="col-3 loader-section section-left"><div className="bg"></div></div>
              <div className="col-3 loader-section section-right"><div className="bg"></div></div>
              <div className="col-3 loader-section section-right"><div className="bg"></div></div>
            </div>
          </div>
        </div>
      )}

      {/* Mouse Cursor */}
      <div className="mouse-cursor cursor-outer"></div>
      <div className="mouse-cursor cursor-inner"></div>

      {/* Back to Top */}
      <button id="back-top" className="back-to-top">
        <i className="fa-regular fa-arrow-up"></i>
      </button>

      <Header />
      <Hero />
      <Offers />
      <About />
      <PopularDeals />
      <CtaBanner />
      <Categories />
      <FoodMenu />
      <Chefs />
      <AppDownload />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
