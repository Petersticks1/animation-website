const dishes = [
  { img: '/assets/img/dishes/dishes2_1.png', name: 'Chicken Pizza', price: '$24.00', delay: '0.2s' },
  { img: '/assets/img/dishes/dishes2_2.png', name: 'Egg and Cucumber', price: '$28.00', delay: '0.4s' },
  { img: '/assets/img/dishes/dishes2_3.png', name: 'Chicken Fried Rice', price: '$20.00', delay: '0.6s' },
  { img: '/assets/img/dishes/dishes2_4.png', name: 'Chicken Leg Piece', price: '$58.00', delay: '0.8s' },
  { img: '/assets/img/dishes/dishes2_5.png', name: 'Chinese Pasta', price: '$70.00', delay: '0.9s' },
];

export function PopularDeals() {
  return (
    <section id="menu" className="popular-dishes-section fix section-padding pt-0">
      <div className="popular-dishes-wrapper-container">
        <div className="container">
          <div className="popular-dishes-wrapper style2 section-padding bg-white">
            <div className="shape1 float-bob-x d-none d-xxl-block">
              <img src="/assets/img/shape/popularDishesShape1_1.png" alt="shape" />
            </div>
            <div className="shape2 float-bob-x d-none d-xxl-block">
              <img src="/assets/img/shape/popularDishesShape1_2.png" alt="shape" />
            </div>
            <div className="container">
              <div className="title-area">
                <div className="sub-title text-center wow fadeInUp" data-wow-delay="0.5s">
                  <img className="me-1" src="/assets/img/icon/titleIcon.svg" alt="icon" />
                  POPULAR DISHES
                  <img className="ms-1" src="/assets/img/icon/titleIcon.svg" alt="icon" />
                </div>
                <h2 className="title wow fadeInUp" data-wow-delay="0.7s">
                  Our Most Popular Deals
                </h2>
              </div>

              <div className="dishes-card-wrap style1 mb-60">
                {dishes.map((dish, i) => (
                  <div key={i} className="dishes-card style2 wow fadeInUp" data-wow-delay={dish.delay}>
                    <div className="dishes-thumb">
                      <img src={dish.img} alt="thumb" />
                      <div className="circle-shape">
                        <img className="cir36" src="/assets/img/food-items/circleShape.png" alt="shape" />
                      </div>
                    </div>
                    <div className="dishes-content">
                      <a href="#">
                        <h3>{dish.name}</h3>
                      </a>
                      <div className="star">
                        <img src="/assets/img/icon/star2.svg" alt="icon" />
                      </div>
                      <div className="text">Fresh &amp; Delicious</div>
                      <h6>{dish.price}</h6>
                      <a href="#" className="theme-btn style6">
                        Order Now <i className="fa-regular fa-basket-shopping"></i>
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="btn-wrapper">
                <a className="theme-btn" href="#">
                  VIEW ALL ITEMS <i className="fa-sharp fa-regular fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
