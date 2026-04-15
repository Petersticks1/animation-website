const offers = [
  {
    bg: '/assets/img/bg/offerBG2_1.jpg',
    price: 'start price $25',
    title: 'TODAY SPACIAL FOOD',
    desc: 'Limits Time Offer',
    thumb: '/assets/img/offer/offerThumb1_2.png',
    btnStyle: 'style5',
    textWhite: true,
  },
  {
    bg: '/assets/img/bg/offerBG2_2.jpg',
    price: 'start price $28',
    title: 'Special Chicken Roll',
    desc: 'Limits Time Offer',
    thumb: '/assets/img/offer/offerThumb1_3.png',
    btnStyle: 'style4',
    textWhite: false,
  },
  {
    bg: '/assets/img/bg/offerBG2_3.jpg',
    price: 'start price $55',
    title: 'SPICY FRIED CHICKEN',
    desc: 'Limits Time Offer',
    thumb: '/assets/img/offer/offerThumb1_1.png',
    btnStyle: 'style4',
    textWhite: true,
  },
];

export function Offers() {
  return (
    <div className="offer-section fix bg-color2 mt-5">
      <div className="offer-wrapper">
        <div className="container">
          <div className="row gy-4">
            {offers.map((offer, i) => (
              <div key={i} className="col-lg-6 col-xl-4">
                <div
                  className="offer-card style1 wow fadeInUp"
                  data-wow-delay={`${0.2 + i * 0.25}s`}
                  style={{ backgroundImage: `url(${offer.bg})` }}
                >
                  <div className="offer-content">
                    <h6 className={offer.textWhite ? 'text-white' : ''}>{offer.price}</h6>
                    <h3>{offer.title}</h3>
                    <p className={offer.textWhite ? 'text-white' : ''}>{offer.desc}</p>
                    <a href="#menu" className={`theme-btn ${offer.btnStyle}`}>
                      ORDER NOW <i className="fa-sharp fa-regular fa-arrow-right"></i>
                    </a>
                  </div>
                  <div className="offer-thumb">
                    <img className="thumbImg" src={offer.thumb} alt="thumb" />
                    <div className="shape float-bob-x">
                      <img src="/assets/img/shape/offerShape1_4.png" alt="shape" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
