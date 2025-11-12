import React from 'react'
import DestinationsSection from '../components/DestinationsSection'
import OffersCard from '../components/OffersCard'
import OffersSection from '../components/OffersSection'
import ProgressSection from '../components/ProgressSection'
import WhyChooseUs from '../components/WhyChooseUs'
import PackagesSection from '../components/PackagesSection'
import BookNow from '../components/BookNow'
import { useNavigate } from 'react-router-dom'

const Services = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/");
  }
  return (
    <>
      <section
        className="hero-section d-flex align-items-center text-center text-white position-relative"
        style={{
          background: "linear-gradient(rgba(221, 248, 231, 0.62), rgba(206, 240, 218, 0.6))",
          height: "90vh",
        }}
      >
        <div className="container position-relative z-2">
          <h6
            className="text-success fw-semibold text-uppercase mb-3"
            data-aos="fade-down"
            data-aos-duration="1000"
          >
            Vardhaman - Reliable & Professional Taxi Services
          </h6>

          <h1
            className="fw-bold display-4 text-dark mb-3"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            Explore Our Premium <span className="text-success">Taxi Services</span>
          </h1>

          <p
            className="lead text-muted mb-4"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Whether it's a business trip, airport transfer, or weekend getaway —
            we offer <b>safe, affordable, and comfortable rides</b> across major routes like
            Ahmednagar–Pune, Pune–Ahmednagar, Nashik, and Aurangabad.
          </p>

          <button onClick={handleClick} className="btn btn-success btn-lg px-4 py-2 shadow-sm">
            <i className="fa-solid fa-car-side me-2"></i> View All Services
          </button>
        </div>
      </section>

      {/* ================= DESTINATIONS ================= */}
      <DestinationsSection />

      {/* ================= OFFER CARDS ================= */}
      <OffersCard />

      {/* ================= OFFERS ================= */}
      <OffersSection />

      {/* ================= EXPERIENCE ================= */}
      <ProgressSection />

      {/* ================= PACKAGES ================= */}
      <div className="container text-center py-5" data-aos="fade-up">
        <h6 className="text-success">Cab Rates for Ahmednagar To Pune, Nashik, Aurangabad</h6>
        <h1 className="fw-bold">
          Flexible Pricing for Every Ride<span className="text-success">.</span>
        </h1>
        <p className="text-muted">
          We keep our pricing transparent and adaptive — updated monthly to reflect
          changes in fuel, traffic, and seasonal demand.
        </p>
      </div>
      <PackagesSection />

      {/*  ================= WHY CHOOSE US ================= */}
      <WhyChooseUs />

      {/*  ================= BOOK NOW ================= */}
      <div className="container p-5">
        <div className="row">
          <div className="col-md-12 text-center">
            <h6 className='text-success fw-semibold text-uppercase'>Pune To Ahmednagar Cab/Taxi Service On One Click</h6>
            <h1 className='fw-bold'>Book Now For Exclusive Ride With Us<span className='text-success'>.</span></h1>
            <p className='text-muted'>Experience comfort, safety, and reliability like never before.
              Book your taxi today for <b>Ahmednagar To Pune, Nashik, Aurangabad And Pune To Ahmednagar</b> and enjoy a smooth, hassle-free ride with our professional drivers and well-maintained vehicles.</p>
          </div>
        </div>
      </div>
      <BookNow />
    </>
  )
}

export default Services