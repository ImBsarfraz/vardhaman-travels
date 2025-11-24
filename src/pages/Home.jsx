import React, { useEffect, useState } from "react";

import ProgressSection from "../components/ProgressSection";
import PackagesSection from "../components/PackagesSection";
import WhyChooseUs from "../components/WhyChooseUs";
import AOS from "aos";
import "aos/dist/aos.css";
import OffersSection from "../components/OffersSection";
import HeroSection from "../components/HeroSection";
import OffersCard from "../components/OffersCard";
import BookNow from "../components/BookNow";
import DestinationsSection from "../components/DestinationsSection";

const Home = () => {

  useEffect(() => {
    AOS.init({ duration: 1500, once: true });
  }, []);

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <div className="container-fluid text-dark p-5 overflow-hidden" style={{
        background: "linear-gradient(rgba(221, 248, 231, 0.62), rgba(206, 240, 218, 0.6))",
      }}>
        <HeroSection />
      </div>

      {/* ================= TOP ROUTES ================= */}
      <DestinationsSection />

      {/* ================= OFFER CARDS ================= */}
      <OffersCard />

      {/* ================= SERVICES ================= */}
      <div className="container text-center p-5" data-aos="fade-up">
        <h6 className="text-success fw-semibold">
          <i className="fa-solid fa-gift me-2"></i>What We Offer for Ahmednagar To Pune Cab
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


      {/* ================= EXPERIENCE ================= */}
      <ProgressSection />

      {/* ================= PACKAGES ================= */}
      <div className="container text-center py-5" data-aos="fade-up">
        <h6 className="text-success">Cab Rates for Ahmednagar To Pune</h6>
        <h1 className="fw-bold">
          Flexible Pricing for Every Ride<span className="text-success">.</span>
        </h1>
        <p className="text-muted">
          We keep our pricing transparent and adaptive — updated monthly to reflect
          changes in fuel, traffic, and seasonal demand.
        </p>
      </div>

      <PackagesSection />

      {/* ================= Booking Section ================= */}
      <div className="container p-5">
        <div className="row">
          <div className="col-md-12 text-center">
            <h6 className='text-success fw-semibold text-uppercase'>Ahmednagar To Pune Cab/Taxi Service On One Click</h6>
            <h1 className='fw-bold'>Book Now A Exclusive Ride<span className='text-success'>.</span></h1>
            <p className='text-muted'>Experience comfort, safety, and reliability like never before.
              Book your taxi today for <b>Ahmednagar To Pune</b> and enjoy a smooth, hassle-free ride with our professional drivers and well-maintained vehicles.</p>
          </div>
        </div>
      </div>
      <BookNow />

      {/* ================= WHY CHOOSE US ================= */}
      <WhyChooseUs />
    </>
  );
};

export default Home;