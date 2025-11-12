import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import OffersSection from '../components/OffersSection';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import HowItWorks from '../components/HowItWorks';

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <>
      {/* Page Header */}
      <div
        className="container-fluid text-center text-dark d-flex flex-column justify-content-center align-items-center"
        style={{
          background:
            'linear-gradient(rgba(221, 248, 231, 0.62), rgba(206, 240, 218, 0.6))',
          height: '90vh',
          backgroundSize: 'cover',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <h1
          className="fw-bold display-4 mb-3"
          data-aos="fade-down"
          style={{
            letterSpacing: '1px',
            textShadow: '2px 2px 8px rgba(0,0,0,0.3)',
          }}
        >
          About Vardhaman Travels<span className="text-success">.</span>
        </h1>
        <div data-aos="fade-up">
          <Link
            to="/"
            className="text-dark text-decoration-none fw-semibold"
          >
            Home
          </Link>{' '}
          <i className="fa-solid fa-chevron-right mx-2 text-success"></i>{' '}
          <span className="fw-semibold">About</span>
        </div>
      </div>

      {/* About Section */}
      <div className="container py-5">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6" data-aos="fade-right">
            <h6 className="text-success fw-semibold text-uppercase mb-2">
              About The Vardhaman Travels
            </h6>
            <h1 className="fw-bold mb-4">
              Trusted Cab Services <br /> Across The Nation
              <span className="text-success">.</span>
            </h1>
            <p className="text-muted lh-lg">
              <b>Vardhaman Travels</b> is your trusted partner for intercity
              cab journeys — delivering safe, reliable, and affordable rides
              from <b>Ahmednagar to Pune</b> and beyond. With over a decade of
              expertise, we combine <b>professionalism and comfort</b> to make
              your travel experience smooth and delightful.
              <br />
              <br />
              From executive rides to family getaways, our mission is to make
              every mile memorable, safe, and on time.
            </p>

            <div className="row mt-4">
              <div className="col-sm-6">
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <i className="fa-solid fa-check-circle text-success me-2"></i>
                    One-Way Taxi Services
                  </li>
                  <li className="mb-2">
                    <i className="fa-solid fa-check-circle text-success me-2"></i>
                    Round-Trip Services
                  </li>
                  <li className="mb-2">
                    <i className="fa-solid fa-check-circle text-success me-2"></i>
                    Airport Transfers
                  </li>
                  <li className="mb-2">
                    <i className="fa-solid fa-check-circle text-success me-2"></i>
                    Outstation Travel
                  </li>
                </ul>
              </div>
              <div className="col-sm-6">
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <i className="fa-solid fa-check-circle text-success me-2"></i>
                    Corporate Rides
                  </li>
                  <li className="mb-2">
                    <i className="fa-solid fa-check-circle text-success me-2"></i>
                    Home Pickup & Drop
                  </li>
                  <li className="mb-2">
                    <i className="fa-solid fa-check-circle text-success me-2"></i>
                    Luxury Vehicle Options
                  </li>
                  <li className="mb-2">
                    <i className="fa-solid fa-check-circle text-success me-2"></i>
                    Professional Drivers
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-lg-6 text-center" data-aos="fade-left">
            <div
              className="shadow-lg rounded-4 overflow-hidden"
              style={{
                border: '5px solid #00b35a20',
                transition: 'transform 0.4s ease, box-shadow 0.4s ease',
              }}
            >
              <img
                src="./assets/best cab service ahmednagar to pune.png"
                alt="Ahmednagar to Pune Cab"
                className="img-fluid rounded-4"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </div>

      <OffersSection />

      {/* Excellence Ride Section */}
      <div
        className="container-fluid py-5 text-center text-light"
        style={{
          background:
            'linear-gradient(135deg, #004d25 0%, #00b35a 100%)',
        }}
      >
        <div className="container" data-aos="fade-up">
          <h6 className="text-uppercase fw-semibold text-warning mb-2">
            Let’s Drive You There — Safely & Comfortably
          </h6>
          <h1 className="fw-bold mb-3 display-6">
            Enjoy Luxury Travel at Affordable Rates
            <span className="text-warning">.</span>
          </h1>
          <p className="text-light opacity-75 mb-4">
            Experience comfort, punctuality, and elegance with our
            door-to-door taxi service between <b>Ahmednagar and Pune</b>.
            Choose from Sedans, SUVs, and Executive cars — all driven by
            professionals who care about your journey.
          </p>
          <img
            src="./assets/best ahmednagar to pune cab.png"
            alt="Luxury Ride"
            className="img-fluid rounded-4 shadow-lg"
            style={{
              maxWidth: '700px',
              border: '5px solid rgba(255,255,255,0.1)',
            }}
            data-aos="zoom-in"
          />
        </div>
      </div>

      {/* How It Works */}
      <div className="container text-center py-5">
        <h6 className="text-success fw-semibold text-uppercase mb-2">
          How It Works
        </h6>
        <h1 className="fw-bold mb-5">
          Easy Steps to Book Your Ride<span className="text-success">.</span>
        </h1>
        <HowItWorks />
      </div>

      {/* Experience */}
      <div className="container py-5 text-center" data-aos="fade-up">
        <h6 className="text-success fw-semibold text-uppercase">
          Years of Trusted Experience
        </h6>
        <h1 className="fw-bold mb-3">
          Delivering Safe, Reliable Travel Since 2019
          <span className="text-success">.</span>
        </h1>
        <p className="text-muted lh-lg w-75 mx-auto">
          With years of excellence, we continue to connect people across
          cities through reliable, professional, and value-driven cab
          services. Your journey with <b>Vardhaman Travels</b> is not just
          about reaching a destination — it’s about traveling with trust,
          comfort, and class.
        </p>
      </div>
    </>
  );
};

export default About;
