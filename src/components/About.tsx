const marqueeItems = ['chicken pizza', 'GRILLED CHICKEN', 'BURGER', 'CHICKEN PIZZA', 'FRESH PASTA', 'ITALIANO FRENCH FRY', 'CHICKEN FRY'];

export function About() {
  return (
    <section id="about" className="about-us-section fix section-padding pt-0">
      <div className="about-wrapper style2">
        <div className="shape1 d-none d-xxl-block">
          <img src="/assets/img/shape/aboutShape2_1.png" alt="shape" />
        </div>
        <div className="container">
          <div className="about-us section-padding">
            <div className="row d-flex align-items-center">
              {/* Thumb */}
              <div className="col-lg-6 d-flex align-items-center justify-content-center justify-content-xl-start">
                <div className="about-thumb mb-5 mb-lg-0">
                  <img src="/assets/img/about/aboutThumb2_1.png" alt="thumb" />
                  <div className="video-wrap">
                    <a
                      href="https://www.youtube.com/watch?v=f2Gzr8sAGB8"
                      className="play-btn popup-video"
                    >
                      <img className="cir36" src="/assets/img/shape/player.svg" alt="icon" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="col-lg-6">
                <div className="title-area">
                  <div className="sub-title text-start wow fadeInUp" data-wow-delay="0.5s">
                    <img className="me-1" src="/assets/img/icon/titleIcon.svg" alt="icon" />
                    About US
                    <img className="ms-1" src="/assets/img/icon/titleIcon.svg" alt="icon" />
                  </div>
                  <h2 className="title text-start wow fadeInUp" data-wow-delay="0.7s">
                    Variety of flavours from american cuisine
                  </h2>
                  <div className="text text-start wow fadeInUp" data-wow-delay="0.8s">
                    Every dish is not just prepared — it's crafted with the utmost precision and a deep
                    understanding of flavor harmony. The experienced hands of our chefs bring the best
                    to your table.
                  </div>
                </div>
                <div className="fancy-box-wrapper">
                  <div className="fancy-box">
                    <div className="item">
                      <img src="/assets/img/icon/aboutIcon1_1.svg" alt="icon" />
                    </div>
                    <div className="item">
                      <h6>Super Quality Food</h6>
                      <p>Served our Tasty Food &amp; good food by friendly staff</p>
                    </div>
                  </div>
                  <div className="fancy-box">
                    <div className="item">
                      <img src="/assets/img/icon/aboutIcon1_2.svg" alt="icon" />
                    </div>
                    <div className="item">
                      <h6>Qualified Chef</h6>
                      <p>Served our Tasty Food &amp; good food by friendly staff</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="marquee-wrapper style-1 text-slider section-padding pt-0">
        <div className="marquee-inner to-left">
          <ul className="marqee-list d-flex">
            <li className="marquee-item style1">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <span key={i}>
                  <span className="text-slider"></span>
                  <span className="text-slider text-style">{item}</span>
                </span>
              ))}
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
