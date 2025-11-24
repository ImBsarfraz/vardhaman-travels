import React, { useEffect } from 'react'
import PuneToAhmednagarHero from '../components/PuneToAhmednagarHero'
import OffersCard from '../components/OffersCard'
import OffersSection from '../components/OffersSection'
import AboutSection from '../components/AboutSection'
import ProgressSection from '../components/ProgressSection'
import PackagesSection from '../components/PackagesSection'
import WhyChooseUs from '../components/WhyChooseUs'
import BookNow from '../components/BookNow'


const Destination = () => {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <div className="container-fluid py-5 bg-light overflow-hidden" style={{
        background: "linear-gradient(rgba(221, 248, 231, 0.62), rgba(206, 240, 218, 0.6))",
      }}>
        <PuneToAhmednagarHero />
      </div>

      {/* ================= OFFER CARDS ================= */}
      <OffersCard />

      {/* ================= SERVICES ================= */}
      <div className="container text-center p-5" data-aos="fade-up">
        <h6 className="text-success fw-semibold">
          <i className="fa-solid fa-gift me-2"></i>What We Offer for Ahmednagar To Aurangabad Cab
        </h6>
        <h1 className="fw-bold mb-3">
          We Offer The Best For You<span className="text-success">.</span>
        </h1>
        <p className="text-muted w-75 mx-auto">
          From daily commutes to weekend getaways, enjoy safe, affordable, and
          on-time travel starting at ₹70 only!
        </p>
      </div>
      <OffersSection />

      {/* ================= ABOUT SECTION ================= */}
      <div className="container-fluid py-5 bg-light">
        <div className="row align-items-center px-4">
          <div className="col-md-6 text-center" data-aos="zoom-in">
            <img
              src="./assets/ahmednagar to pune service.png"
              alt="Ahmednagar to Pune Cab Service"
              className="img-fluid rounded shadow-lg about-img"
              style={{ width: "80%", transition: "transform 0.4s ease" }}
            />
          </div>

          <div className="col-md-6" data-aos="fade-left">
            <h6 className="text-success fw-semibold text-uppercase mb-3">
              <i className="fa-solid fa-circle-info me-2"></i>About Ahmednagar To Aurangabad Cab
            </h6>
            <h1 className="fw-bold mb-3">Trusted Cab Services Across the City</h1>
            <p className="text-secondary">
              Reliable <b className="text-dark">door-to-door taxi</b> services with
              affordable options — ideal for business, leisure, or family trips.
            </p>

            <div className="mt-4">
              <div className="d-flex align-items-start mb-4">
                <div className="me-3 text-success fs-3">
                  <i className="fa-solid fa-route"></i>
                </div>
                <div>
                  <h5 className="fw-semibold mb-1">Long Distance Trips</h5>
                  <p className="text-muted">
                    Safe, comfortable journeys for business or leisure beyond city limits.
                  </p>
                </div>
              </div>

              <div className="d-flex align-items-start">
                <div className="me-3 text-success fs-3">
                  <i className="fa-solid fa-taxi"></i>
                </div>
                <div>
                  <h5 className="fw-semibold mb-1">Cab Tour Services</h5>
                  <p className="text-muted">
                    Discover top tourist spots like Shirdi, Lonavala, and Mahabaleshwar with our custom tours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= EXPERIENCE ================= */}
      <ProgressSection />

      {/* ================= PACKAGES ================= */}
      <div className="container text-center py-5" data-aos="fade-up">
        <h6 className="text-success">Cab Rates for Ahmednagar To Aurangabad</h6>
        <h1 className="fw-bold">
          Flexible Pricing for Every Ride<span className="text-success">.</span>
        </h1>
        <p className="text-muted">
          We keep our pricing transparent and adaptive — updated monthly to reflect
          changes in fuel, traffic, and seasonal demand.
        </p>
      </div>

      <PackagesSection />

      {/* ================= BOOK NOW ================= */}
      <div className="container p-5">
        <div className="row">
          <div className="col-md-12 text-center">
            <h6 className='text-success fw-semibold text-uppercase'>Ahmednagar To Aurangabad Cab/Taxi Service On One Click</h6>
            <h1 className='fw-bold'>Book Now For Exclusive Ride With Us<span className='text-success'>.</span></h1>
            <p className='text-muted'>Experience comfort, safety, and reliability like never before.
              Book your taxi today for <b>Ahmednagar To Aurangabad</b> and enjoy a smooth, hassle-free ride with our professional drivers and well-maintained vehicles.</p>
          </div>
        </div>
      </div>
      <BookNow />

      {/* ================= WHY CHOOSE US ================= */}
      <WhyChooseUs />
    </>
  )
}

export default Destination