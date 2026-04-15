const categories = [
  { img: '/assets/img/dishes/dishes3_1.jpg', name: 'Chicken Burger', varieties: '13+ Varieties' },
  { img: '/assets/img/dishes/dishes3_2.jpg', name: 'Chinese Pasta', varieties: '10+ Varieties' },
  { img: '/assets/img/dishes/dishes3_3.jpg', name: 'Chicken Pizza', varieties: '15+ Varieties' },
  { img: '/assets/img/dishes/dishes3_4.jpg', name: 'Grilled Chicken', varieties: '30+ Varieties' },
  { img: '/assets/img/dishes/dishes3_5.jpg', name: 'Chicken Grille', varieties: '10+ Varieties' },
  { img: '/assets/img/dishes/dishes3_1.jpg', name: 'Chinese Pasta', varieties: '10+ Varieties' },
];

const marqueeItems = ['chicken pizza', 'GRILLED CHICKEN', 'BURGER', 'CHICKEN PIZZA', 'FRESH PASTA', 'ITALIANO FRENCH FRY', 'CHICKEN FRY'];

export function Categories() {
  return (
    <section className="popular-dishes-section fix section-padding">
      <div className="popular-dishes-wrapper style3">
        <div className="shape1 d-none d-xxl-block">
          <img src="/assets/img/shape/dishesShape3_1.png" alt="shape" />
        </div>
        <div className="shape2 d-none d-xxl-block">
          <img src="/assets/img/shape/dishesShape3_2.png" alt="shape" />
        </div>
        <div className="container">
          <div className="title-area">
            <div className="sub-title text-center wow fadeInUp" data-wow-delay="0.5s">
              <img className="me-1" src="/assets/img/icon/titleIcon.svg" alt="icon" />
              POPULAR DISHES
              <img className="ms-1" src="/assets/img/icon/titleIcon.svg" alt="icon" />
            </div>
            <h2 className="title wow fadeInUp" data-wow-delay="0.7s">
              Our Feature Category
            </h2>
          </div>

          <div className="slider-area">
            <div className="swiper popularDishesSliderOne">
              <div className="swiper-wrapper">
                {categories.map((cat, i) => (
                  <div key={i} className="swiper-slide">
                    <div className="dishes-card style3">
                      <div className="dishes-thumb">
                        <img src={cat.img} alt="thumb" />
                        <div className="view-more">
                          <a href="#">
                            <h3>VIEW MORE</h3>
                          </a>
                        </div>
                      </div>
                      <div className="dishes-content">
                        <a href="#">
                          <h3>{cat.name}</h3>
                        </a>
                        <p>{cat.varieties}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="marquee-wrapper style-1 text-slider section-padding pt-0 mt-5">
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
