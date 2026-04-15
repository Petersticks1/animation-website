const slides = [
  {
    title: 'SPICY FRIED CHICKEN',
    thumb: '/assets/img/banner/bannerThumb2_1.png',
  },
  {
    title: 'SPICY FRIED NOODLES',
    thumb: '/assets/img/banner/bannerThumb2_2.png',
  },
  {
    title: 'SPICY FRIED PASTA',
    thumb: '/assets/img/banner/bannerThumb2_3.png',
  },
];

export function Hero() {
  return (
    <section className="banner-section fix">
      <div className="slider-area">
        <div className="swiper banner2-slider">
          <div className="swiper-wrapper">
            {slides.map((slide, i) => (
              <div key={i} className="swiper-slide">
                <div className="banner-wrapper style2 bg-img">
                  <div className="shape1_1 d-none d-xxl-block float-bob-x">
                    <img src="/assets/img/shape/bannerShape2_1.svg" alt="shape" />
                  </div>
                  <div className="shape1_2 d-none d-xxl-block float-bob-y">
                    <img src="/assets/img/shape/bannerShape2_2.svg" alt="shape" />
                  </div>
                  <div className="shape1_3 d-none d-xxl-block">
                    <img src="/assets/img/shape/bannerShape2_3.svg" alt="shape" />
                  </div>
                  <div className="shape1_4 d-none d-xxl-block float-bob-x">
                    <img src="/assets/img/shape/bannerShape2_4.svg" alt="shape" />
                  </div>
                  <div className="shape1_5 d-none d-xxl-block float-bob-y">
                    <img src="/assets/img/shape/bannerShape2_5.svg" alt="shape" />
                  </div>
                  <div className="shape1_6 d-none d-xxl-block cir36">
                    <img src="/assets/img/shape/bannerShape1_6.svg" alt="shape" />
                  </div>
                  <div className="overlay"></div>
                  <div className="banner-container">
                    <div className="container">
                      <div className="row">
                        <div className="col-12 col-xxl-6">
                          <div className="banner-title-area">
                            <div className="banner-style1">
                              <div className="section-title">
                                <h6
                                  className="sub-title"
                                  data-animation="slideInRight"
                                  data-duration="2s"
                                  data-delay=".3s"
                                >
                                  WELCOME FRESHEAT
                                </h6>
                                <h1
                                  className="title"
                                  data-animation="slideInRight"
                                  data-duration="2s"
                                  data-delay=".5s"
                                >
                                  {slide.title}
                                </h1>
                                <a
                                  className="theme-btn"
                                  href="#menu"
                                  data-animation="slideInRight"
                                  data-duration="2s"
                                  data-delay=".7s"
                                >
                                  ORDER NOW <i className="fa-sharp fa-regular fa-arrow-right"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-12 col-xl-6 d-none d-xxl-block">
                          <div className="banner-thumb-area" data-tilt>
                            <img src={slide.thumb} alt="banner" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="arrow-prev2"><img src="/assets/img/icon/arrowPrev.svg" alt="prev" /></div>
          <div className="arrow-next2"><img src="/assets/img/icon/arrowNext.svg" alt="next" /></div>
          <div className="pagination-class2 swiper-pagination"></div>
        </div>
      </div>
    </section>
  );
}
