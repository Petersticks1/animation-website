const chefs = [
  { img: '/assets/img/chefe/chefeThumb2_1.jpg', name: 'Devon Lane', title: 'President of Sales' },
  { img: '/assets/img/chefe/chefeThumb2_2.jpg', name: 'Ralph Edwards', title: 'Chef Manager' },
  { img: '/assets/img/chefe/chefeThumb2_3.jpg', name: 'Marvin McKinney', title: 'Main Chef' },
];

export function Chefs() {
  return (
    <section className="chefe-section fix section-padding pt-0">
      <div className="chefe-wrapper style1">
        <div className="shape1 d-none d-xxl-block">
          <img className="float-bob-y" src="/assets/img/shape/chefeShape2_1.png" alt="shape" />
        </div>
        <div className="shape2 d-none d-xxl-block">
          <img className="float-bob-x" src="/assets/img/shape/chefeShape2_2.png" alt="shape" />
        </div>
        <div className="container">
          <div className="title-area">
            <div className="sub-title text-center wow fadeInUp" data-wow-delay="0.5s">
              <img className="me-1" src="/assets/img/icon/titleIcon.svg" alt="icon" />
              OUR CHEF
              <img className="ms-1" src="/assets/img/icon/titleIcon.svg" alt="icon" />
            </div>
            <h2 className="title wow fadeInUp" data-wow-delay="0.7s">
              Meet Our Expert Chefs
            </h2>
          </div>

          <div className="chefe-card-wrap style1 pb-5">
            <div className="row gy-5 gx-80">
              {chefs.map((chef, i) => (
                <div key={i} className="col-md-6 col-xl-4">
                  <div className="chefe-card style2 wow fadeInUp" data-wow-delay={`${0.2 + i * 0.15}s`}>
                    <div className="chefe-thumb">
                      <img src={chef.img} alt="thumb" />
                    </div>
                    <div className="icon">
                      <span>Share</span>
                      <a href="https://www.facebook.com/"><i className="fa-brands fa-facebook-f"></i></a>
                      <a href="https://www.youtube.com/"><i className="fa-brands fa-youtube"></i></a>
                      <a href="https://www.linkedin.com/"><i className="fa-brands fa-linkedin-in"></i></a>
                    </div>
                    <div className="chefe-content">
                      <a href="#">
                        <h3>{chef.name}</h3>
                      </a>
                      <p>{chef.title}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
