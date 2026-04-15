const testimonials = [
  {
    text: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock!",
    profiles: [
      '/assets/img/testimonial/testimonialProfile2_1.png',
      '/assets/img/testimonial/testimonialProfile2_2.png',
      '/assets/img/testimonial/testimonialProfile2_3.png',
    ],
  },
  {
    text: "The food was absolutely amazing! Every dish was crafted with love and the service was impeccable. Our guests couldn't stop raving about the quality and freshness of everything served.",
    profiles: [
      '/assets/img/testimonial/testimonialProfile2_1.png',
      '/assets/img/testimonial/testimonialProfile2_2.png',
      '/assets/img/testimonial/testimonialProfile2_3.png',
    ],
  },
];

export function Testimonials() {
  return (
    <section className="testimonial-section fix section-padding bg-white">
      <div className="vagetable-shape">
        <img src="/assets/img/testimonial/vagetable-shape.png" alt="img" />
      </div>
      <div className="chili-shape">
        <img src="/assets/img/testimonial/chili-shape.png" alt="img" />
      </div>
      <div className="testimonial-wrapper style2">
        <div className="container">
          <div className="testimonial-wrap style2">
            <div className="row gx-80 gy-5">
              {/* Content */}
              <div className="col-xl-7 order-2 order-xl-1">
                <div className="title-area">
                  <div className="sub-title text-start wow fadeInUp" data-wow-delay="0.5s">
                    <img className="me-1" src="/assets/img/icon/titleIcon.svg" alt="icon" />
                    TESTIMONIALS
                    <img className="ms-1" src="/assets/img/icon/titleIcon.svg" alt="icon" />
                  </div>
                  <h2 className="title text-start wow fadeInUp" data-wow-delay="0.7s">
                    What our happy customers are saying
                  </h2>
                </div>

                <div className="slider-area">
                  <div className="swiper testimonialSliderTwo">
                    <div className="swiper-wrapper">
                      {testimonials.map((t, i) => (
                        <div key={i} className="swiper-slide">
                          <div className="testimonial-card style2">
                            <div className="quote">
                              <img src="/assets/img/icon/quote.svg" alt="icon" />
                            </div>
                            <p>{t.text}</p>
                            <div className="profile-box">
                              <div className="one"><img src={t.profiles[0]} alt="profile" /></div>
                              <div className="two"><img src={t.profiles[1]} alt="profile" /></div>
                              <div className="three"><img src={t.profiles[2]} alt="profile" /></div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="btn-wrap">
                      <div className="arrow-prev"><i className="fa-regular fa-arrow-left"></i></div>
                      <div className="arrow-next"><i className="fa-regular fa-arrow-right"></i></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Thumb */}
              <div className="col-xl-5 order-1 order-xl-2">
                <div className="testimonial-thumb">
                  <img src="/assets/img/testimonial/testimonialThumb2_1.png" alt="thumb" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
