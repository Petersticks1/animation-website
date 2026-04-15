import { useState } from 'react';

export function Contact() {
  const [form, setForm] = useState({ date: '', time: '', guests: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Your booking request has been sent!');
  };

  return (
    <section id="contact" className="contact-section fix bg-color3">
      <div className="contact-shape">
        <img src="/assets/img/shape/cta-shape.png" alt="img" />
      </div>
      <div className="contact-wrapper style1 section-padding">
        <div className="shape">
          <img src="/assets/img/contact/contactThumb1_1.png" alt="thumb" />
        </div>
        <div className="shape2">
          <img src="/assets/img/contact/contactThumb1_2.jpg" alt="shape" />
        </div>
        <div className="container">
          <div className="row g-5 d-flex justify-content-center">
            {/* Form */}
            <div className="col-xl-5 d-flex align-items-center justify-content-center justify-content-md-start z-3 order-2 order-xl-1">
              <div className="contact-card-wrap">
                <div className="title-area">
                  <div className="sub-title text-white text-start wow fadeInUp" data-wow-delay="0.5s">
                    <img className="me-1" src="/assets/img/icon/titleIconWhite.svg" alt="icon" />
                    CONTACT US
                    <img className="ms-1" src="/assets/img/icon/titleIconWhite.svg" alt="icon" />
                  </div>
                  <h2 className="title text-start text-white wow fadeInUp" data-wow-delay="0.7s">
                    Book a Table with Our Experts
                  </h2>
                </div>

                <div className="contact-form style1">
                  <form className="row g-3" onSubmit={handleSubmit}>
                    <div className="col-md-6 wow fadeInUp" data-wow-delay="0.2s">
                      <label htmlFor="date" className="form-label">Select Date*</label>
                      <input
                        type="date"
                        className="form-control"
                        id="date"
                        value={form.date}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6 wow fadeInUp" data-wow-delay="0.4s">
                      <label htmlFor="time" className="form-label">Select Time*</label>
                      <input
                        type="time"
                        className="form-control"
                        id="time"
                        value={form.time}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-12 wow fadeInUp" data-wow-delay="0.6s">
                      <label htmlFor="guests" className="form-label">Type Of Service*</label>
                      <input
                        className="form-control"
                        id="guests"
                        placeholder="Total Guests"
                        value={form.guests}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-12 wow fadeInUp" data-wow-delay="0.8s">
                      <label htmlFor="message" className="form-label">Your Message</label>
                      <textarea
                        id="message"
                        className="form-control"
                        placeholder="Write your message here..."
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                      ></textarea>
                    </div>
                    <div className="col-12 wow fadeInUp" data-wow-delay="0.9s">
                      <button type="submit" className="theme-btn style5">
                        BOOK A TABLE <i className="fa-sharp fa-regular fa-arrow-right"></i>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* Video */}
            <div className="col-xl-7 d-flex align-items-center justify-content-center order-1 order-xl-2 wow fadeInUp" data-wow-delay="0.2s">
              <div className="video-wrap">
                <a href="https://www.youtube.com/watch?v=f2Gzr8sAGB8" className="play-btn popup-video">
                  <img className="cir36" src="/assets/img/shape/player.svg" alt="icon" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
