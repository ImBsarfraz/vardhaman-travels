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
          height: "90vh",
        }}>
        <PuneToAhmednagarHero />
      </div>

      {/* ================= OFFER CARDS ================= */}
      <OffersCard />

      {/* ================= SERVICES ================= */}
      <OffersSection />

      {/* ================= ABOUT SECTION ================= */}
      <AboutSection />

      {/* ================= EXPERIENCE ================= */}
      <ProgressSection />

      {/* ================= PACKAGES ================= */}
      <div className="container text-center py-5" data-aos="fade-up">
        <h6 className="text-success">Cab Rates for Pune To Ahmednagar</h6>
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
            <h6 className='text-success fw-semibold text-uppercase'>Pune To Ahmednagar Cab/Taxi Service On One Click</h6>
            <h1 className='fw-bold'>Book Now For Exclusive Ride With Us<span className='text-success'>.</span></h1>
            <p className='text-muted'>Experience comfort, safety, and reliability like never before.
              Book your taxi today for <b>Pune To Ahmednagar</b> and enjoy a smooth, hassle-free ride with our professional drivers and well-maintained vehicles.</p>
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