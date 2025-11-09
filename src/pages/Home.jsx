import React, { useEffect, useState } from "react";
import { CardData, OurOffers } from "./MasterData";
import ProgressSection from "../components/ProgressSection";
import PackagesSection from "../components/PackagesSection";
import WhyChooseUs from "../components/WhyChooseUs";
import AOS from "aos";
import "aos/dist/aos.css";

const Home = () => {
  const [cardData, setCardData] = useState([]);
  const [offerData, setOfferData] = useState([]);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    setCardData(CardData);
    setOfferData(OurOffers);
  }, []);

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <div className="container-fluid py-5 bg-light overflow-hidden">
        <div className="row align-items-center px-4">
          {/* Text Section */}
          <div className="col-md-6" data-aos="fade-right">
            <h6 className="text-uppercase text-success fw-semibold mb-2">
              <i className="fa-solid fa-taxi me-2"></i>Vardhaman — Most Trusted Cab
            </h6>
            <h1 className="fw-bold display-5 lh-sm mb-3">
              Ahmednagar <span className="text-success">→</span> Pune <br />
              Taxi Service<span className="text-success">.</span>
            </h1>
            <p className="text-secondary fs-5">
              Enjoy a <span className="fw-semibold text-dark">comfortable</span>,
              <span className="fw-semibold text-dark"> hassle-free</span> ride — anytime, anywhere.
            </p>
            <button className="btn btn-success btn-lg mt-4 px-4 shadow-sm">
              <a
                href="tel:+917277290290"
                style={{ textDecoration: "none", color: "white" }}
              >
                <i className="fa-solid fa-phone me-2"></i> Book Now
              </a>
            </button>
          </div>

          {/* Image Section */}
          <div className="col-md-6 text-center" data-aos="fade-left">
            <img
              src="./assets/ahmednagar-to-pune.png"
              alt="Ahmednagar to Pune Taxi"
              className="img-fluid rounded shadow-lg hero-img"
              style={{
                width: "100%",
                maxWidth: "300px",
                height: "100%",
                transition: "transform 0.6s ease, box-shadow 0.6s ease",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 0 30px rgba(0, 128, 0, 0.3)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>
        </div>
      </div>

      {/* ================= OFFER CARDS ================= */}
      <div className="container p-5">
        <div className="row g-4">
          {cardData.map((data, index) => (
            <div className="col-md-4" key={index} data-aos="zoom-in">
              <div className="card shadow-lg border-0 h-100 rounded-4 overflow-hidden">
                <img src={data.image} className="card-img-top" alt={data.title} />
                <div className="card-body text-center">
                  <h5 className="fw-semibold text-dark mt-2">{data.title}</h5>
                  <button className="btn btn-success mt-3 px-4">
                    <i className="fa-solid fa-car-side me-2"></i>Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= SERVICES ================= */}
      <div className="container text-center py-5" data-aos="fade-up">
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

      <div className="container py-4">
        <div className="row g-4">
          {offerData.map((offer, index) => (
            <div className="col-md-4" key={index} data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="card border-0 shadow-lg h-100 text-center rounded-4 p-4 offer-card">
                <div className="mb-4">
                  <div className="rounded-circle bg-success bg-opacity-10 p-3 mx-auto">
                    <i className={`${offer.icon} text-success fs-1`}></i>
                  </div>
                </div>
                <h4 className="fw-bold text-dark mb-3">{offer.title}</h4>
                <p className="text-muted">{offer.description}</p>
                <div className="d-flex justify-content-center gap-3 mt-3 flex-wrap">
                  {offer.icons.map((subIcon, i) => (
                    <i key={i} className={`${subIcon} text-success fs-4`}></i>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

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
              <i className="fa-solid fa-circle-info me-2"></i>About Ahmednagar To Pune Cab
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
      <div className="container p-5" data-aos="fade-up">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h6 className="text-success">Our Experience</h6>
            <h1 className="fw-bold">
              Delivering Excellence <br /> Since 2019
              <span className="text-success">.</span>
            </h1>
            <ProgressSection />
          </div>
          <div className="col-md-6 text-center">
            <img
              src="./assets/ahmednagar to pune cab.avif"
              alt="Ahmednagar To Pune"
              className="img-fluid rounded shadow-lg"
              data-aos="zoom-in"
            />
          </div>
        </div>
      </div>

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

      {/* ================= WHY CHOOSE US ================= */}
      <div className="container py-5 text-center" data-aos="fade-up">
        <h6 className="text-success fw-semibold text-uppercase mb-3">
          <i className="fa-solid fa-star me-2"></i>Our Exclusive Services
        </h6>
        <h1 className="fw-bold display-5 mb-3">
          Exclusive Services For You<span className="text-success">.</span>
        </h1>
        <p className="text-muted">
          <b>Safe. Fast. Affordable.</b> Experience comfort and reliability with the most trusted taxi service.
        </p>
      </div>
      <WhyChooseUs />
    </>
  );
};

export default Home;