import { useState } from 'react';

const leftItems = [
  { id: 'chinesePasta', img: '/assets/img/menu/menuThumb2_1.png', name: 'Chinese Pasta', desc: "It's a testament to our.", price: '$15.99' },
  { id: 'chickenFriedRice', img: '/assets/img/menu/menuThumb2_2.png', name: 'Chicken Fried Rice', desc: "It's a testament to our.", price: '$25.99' },
  { id: 'chickenPizza', img: '/assets/img/menu/menuThumb2_3.png', name: 'Chicken Pizza', desc: "It's a testament to our.", price: '$35.99' },
  { id: 'chickenNoodles', img: '/assets/img/menu/menuThumb2_4.png', name: 'Chicken Noodles', desc: "It's a testament to our.", price: '$45.99' },
  { id: 'grilledChicken', img: '/assets/img/menu/menuThumb2_5.png', name: 'Grilled Chicken', desc: "It's a testament to our.", price: '$55.99' },
];

const rightItems = [
  { id: 'eggCucumber', img: '/assets/img/menu/menuThumb2_6.png', name: 'Egg and Cucumber', desc: "It's a testament to our.", price: '$75.99' },
  { id: 'chickenWhiteRice', img: '/assets/img/menu/menuThumb2_7.png', name: 'Chicken White Rice', desc: "It's a testament to our.", price: '$85.99' },
  { id: 'specialBurger', img: '/assets/img/menu/menuThumb2_8.png', name: 'Special Burger', desc: "It's a testament to our.", price: '$95.99' },
  { id: 'vegetablesBurger', img: '/assets/img/menu/menuThumb2_9.png', name: 'Vegetables Burger', desc: "It's a testament to our.", price: '$25.99' },
  { id: 'briefChicken', img: '/assets/img/menu/menuThumb2_10.png', name: 'Brief Chicken', desc: "It's a testament to our.", price: '$252.99' },
];

export function FoodMenu() {
  const [active, setActive] = useState('chinesePasta');

  const allItems = [...leftItems, ...rightItems];

  return (
    <section className="food-menu-section fix section-padding pt-0">
      <div className="food-menu-wrapper-container style2">
        <div className="container">
          <div className="food-menu-wrapper style2 section-padding">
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

              <div className="food-menu-tab-wrapper style2">
                <div className="row gy-5">
                  {/* Left tabs */}
                  <div className="col-xl-4 d-flex align-items-center justify-content-center">
                    <div className="tab-left">
                      <ul className="nav nav-pills mb-3">
                        {leftItems.map((item) => (
                          <li key={item.id} className="nav-item" role="presentation">
                            <div
                              className={`nav-link${active === item.id ? ' active' : ''}`}
                              onClick={() => setActive(item.id)}
                              style={{ cursor: 'pointer' }}
                            >
                              <div className="single-menu-items">
                                <div className="details">
                                  <div className="menu-item-thumb">
                                    <img src={item.img} alt="thumb" />
                                  </div>
                                  <div className="menu-content">
                                    <h3>{item.name}</h3>
                                    <p>{item.desc}</p>
                                  </div>
                                </div>
                                <h6>{item.price}</h6>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Center image */}
                  <div className="col-xl-4 d-flex align-items-center justify-content-center">
                    <div className="middle-tab-content">
                      {allItems.map((item) => (
                        <div
                          key={item.id}
                          className={`tab-pane fade${active === item.id ? ' show active' : ''}`}
                        >
                          {active === item.id && (
                            <div className="menuthumb">
                              <img src="/assets/img/menu/menuThumb3_1.png" alt="thumb" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right tabs */}
                  <div className="col-xl-4 d-flex align-items-center justify-content-center">
                    <div className="tab-right">
                      <ul className="nav nav-pills mb-3">
                        {rightItems.map((item) => (
                          <li key={item.id} className="nav-item" role="presentation">
                            <div
                              className={`nav-link${active === item.id ? ' active' : ''}`}
                              onClick={() => setActive(item.id)}
                              style={{ cursor: 'pointer' }}
                            >
                              <div className="single-menu-items">
                                <div className="details">
                                  <div className="menu-item-thumb">
                                    <img src={item.img} alt="thumb" />
                                  </div>
                                  <div className="menu-content">
                                    <h3>{item.name}</h3>
                                    <p>{item.desc}</p>
                                  </div>
                                </div>
                                <h6>{item.price}</h6>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
