import React, { useEffect, useState } from 'react'
import { CardData, OurOffers } from './MasterData'
import ProgressSection from '../components/ProgressSection';
import PackagesSection from '../components/PackagesSection';
import WhyChooseUs from '../components/WhyChooseUs';

const Home = () => {
  const [cardData, setCardData] = useState([]);
  const [offerData, setOfferData] = useState([]);

  useEffect(() => {
    setCardData(CardData);
    setOfferData(OurOffers);
  }, [cardData, offerData]);

  return (
    <>
      <div className="container-fluid py-5 bg-light">
        <div className="row align-items-center px-4">

          {/* Left Content */}
          <div className="col-md-6">
            <h6 className="text-uppercase text-success fw-semibold mb-2">
              Vardhaman — Most Trusted Cab
            </h6>
            <h1 className="fw-bold display-5 lh-sm mb-3">
              Ahmednagar <span className="text-success">→</span> Pune <br />
              Taxi Service<span className="text-success">.</span>
            </h1>
            <p className="text-secondary fs-5">
              Enjoy a <span className="fw-semibold text-dark">comfortable</span>,
              <span className="fw-semibold text-dark"> hassle-free</span> ride —
              anytime, anywhere. Our professional drivers ensure a safe and smooth
              journey, every time you travel.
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

          {/* Right Image */}
          <div className="col-md-6 text-center">
            <img
              src="./assets/ahmednagar-to-pune.png"
              alt="Ahmednagar to Pune Taxi"
              className="img-fluid rounded"
              style={{
                width: "80%",
                maxHeight: "450px",
                objectFit: "contain",
                transition: "transform 0.5s ease, box-shadow 0.5s ease",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 0 30px rgba(0, 128, 0, 0.3)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 0 20px rgba(0, 0, 0, 0.1)";
              }}
            />
          </div>
        </div>
      </div>

      <div className="container p-5">
        <div className="row">
          {
            cardData.map((data, index) => (
              <div className="col-md-4" key={index}>
                <div className="card shadow">
                  <div className="card-header p-0">
                    <img src={data.image} width={"100%"} alt="" />
                  </div>
                  <div className="card-body text-center">
                    <h5 className='text-muted'>
                      {data.title}
                    </h5>
                    <button className='mt-3 btn btn-success'>Book Now</button>
                  </div>
                </div>
              </div>
            ))
          }
        </div>
      </div>

      <div className="container p-5">
        <div className="row justify-content-center">
          <div className="col-md-8 text-center">
            <h6 className='text-success'>What We Offer for Ahmednagar To Pune Cab</h6>
            <h1 className='fw-bold'>We Offer The Best For You<span className='text-success'>.</span></h1>
            <h5 className='mt-4 text-muted'>Experience hassle-free rides with professional drivers and comfortable cars.</h5>
            <p>From daily commutes to weekend getaways, enjoy safe, affordable, and on-time travel from Ahmednagar to Pune starting at ₹70 only!</p>
          </div>
        </div>
      </div>

      <div className="container py-5">
        <div className="row g-4">
          {offerData.map((offer, index) => (
            <div className="col-md-4" key={index}>
              <div className="card border-0 shadow-lg h-100 text-center offer-card">
                <div className="card-body p-4">
                  {/* Top Icon Section */}
                  <div className="d-flex justify-content-center align-items-center mb-4">
                    <div className="rounded-circle bg-success bg-opacity-10 p-3 d-flex justify-content-center align-items-center">
                      <i
                        className={`${offer.icon} text-success`}
                        style={{ fontSize: "40px" }}
                      ></i>
                    </div>
                  </div>

                  {/* Title */}
                  <h4 className="fw-bold text-dark mb-3">{offer.title}</h4>

                  {/* Description */}
                  <p className="text-muted mb-4" style={{ fontSize: "15px" }}>
                    {offer.description}
                  </p>

                  <hr className="w-50 mx-auto" />

                  {/* Sub Icons */}
                  <div className="d-flex justify-content-center gap-4 mt-3 flex-wrap">
                    {offer.icons.map((subIcon, i) => (
                      <i
                        key={i}
                        className={`${subIcon} text-success fs-3`}
                        style={{ transition: "transform 0.3s ease, color 0.3s ease" }}
                      ></i>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container-fluid py-5 bg-light">
        <div className="row align-items-center px-4">

          {/* Left Image Section */}
          <div className="col-md-6 text-center mb-4 mb-md-0">
            <img
              src="./assets/ahmednagar to pune service.png"
              alt="Ahmednagar to Pune Cab Service"
              className="rounded shadow-lg img-fluid"
              style={{
                width: "80%",
                maxHeight: "100%",
                objectFit: "cover",
                transition: "transform 0.4s ease, box-shadow 0.4s ease",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "scale(1.03)";
                e.currentTarget.style.boxShadow = "0 0 25px rgba(0, 128, 0, 0.3)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>

          {/* Right Content Section */}
          <div className="col-md-6">
            <h6 className="text-success fw-semibold text-uppercase mb-3">
              About Ahmednagar To Pune Cab
            </h6>
            <h1 className="fw-bold mb-4">
              Trusted Cab Services Across the World
            </h1>
            <p className="text-secondary mb-4">
              We offer reliable <b className="text-dark">door-to-door taxi</b> services from
              <b className="text-dark"> Ahmednagar to Pune</b> and
              <b className="text-dark"> Pune to Ahmednagar</b>.
              Choose from a variety of comfortable and affordable cab options
              to suit your travel needs — whether for business, leisure, or family trips.
            </p>

            {/* Long Distance Trip */}
            <div className="d-flex align-items-start mb-4">
              <div className="me-3 text-success fs-3">
                <i className="fa-solid fa-route"></i>
              </div>
              <div>
                <h4 className="fw-semibold mb-2">Long Distance Trips</h4>
                <p className="text-muted">
                  Planning to travel beyond the city limits? Whether it’s a business
                  trip or a family vacation, enjoy a safe, comfortable, and hassle-free
                  journey with our experienced drivers and well-maintained cabs.
                  Sit back, relax, and travel in comfort and style.
                </p>
              </div>
            </div>

            {/* Taxi Tour Services */}
            <div className="d-flex align-items-start">
              <div className="me-3 text-success fs-3">
                <i className="fa-solid fa-taxi"></i>
              </div>
              <div>
                <h4 className="fw-semibold mb-2">Cab Tour Services</h4>
                <p className="text-muted">
                  Discover top tourist destinations across Ahmednagar, Pune, Lonavala,
                  Mahabaleshwar, and Shirdi with our customized taxi tour packages.
                  Choose your destinations and schedule — we’ll handle the rest!
                  Experience sightseeing made simple, affordable, and memorable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container p-5">
        <div className="row">
          <div className="col-md-6">
            <h6 className='text-success'>Our Experience</h6>
            <h1 className='fw-bold'>Delivering Excellence <br />Since 2019<span className='text-success'>.</span></h1>
            <p>One way taxi Pune To Ahmednagar</p>
            <ProgressSection />
          </div>
          <div className="col-md-6">
            <img
              src="./assets/ahmednagar to pune cab.avif"
              alt="Ahmednagar To Pune"
            />
          </div>
        </div>
      </div>

      <div className="container p-5">
        <div className="row">
          <div className="col-md-12 text-center">
            <h6 className='text-success'>Cab Rates for Ahmednagar To Pune</h6>
            <h1 className='fw-bold'>Flexible Pricing for Every Ride<span className='text-success'>.</span></h1>
            <p className='text-muted mt-3'>Our pricing stays <b>fair, flexible, and fully transparent</b> — adjusted monthly to reflect changes in <br />fuel, traffic, tolls, and seasonal demand.</p>
          </div>
        </div>
      </div>
      <PackagesSection />

      <div className="container py-5 mt-5">
        <div className="row align-items-center">

          {/* Left Image Section */}
          <div className="col-md-6 text-center mb-4 mb-md-0">
            <img
              src="./assets/ahmednagar to pune book.png"
              alt="Ahmednagar to Pune Cab"
              className="img-fluid rounded shadow-lg"
              style={{
                width: "85%",
                maxHeight: "480px",
                objectFit: "contain",
                transition: "transform 0.5s ease, box-shadow 0.5s ease",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 0 35px rgba(0, 128, 0, 0.3)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 0 15px rgba(0, 0, 0, 0.1)";
              }}
            />
          </div>

          {/* Right Text Section */}
          <div className="col-md-6 ps-md-5">
            <h6 className="text-success fw-semibold mb-3 text-uppercase">
              Ahmednagar to Pune Cab Service on One Click
            </h6>

            <h1 className="fw-bold display-5 lh-sm mb-3">
              Book Now, Pay Later<span className="text-success">.</span>
            </h1>

            <p className="text-secondary fs-5">
              No upfront payment required for standard bookings.
              Pay directly to the driver after your journey.
            </p>

            <p className="fw-semibold text-dark fs-6 mt-3">
              💳 Digital payment options available —
              <span className="text-success"> UPI, GPay, Card, or Cash.</span>
            </p>

            <button className="btn btn-success btn-lg mt-4 px-4 shadow-sm">
              <a
                href="tel:+917277290290"
                style={{ textDecoration: "none", color: "white" }}
              >
                <i className="fa-solid fa-phone me-2"></i> Book Your Ride
              </a>
            </button>
          </div>
        </div>
      </div>


      <div className="container p-5">
        <div className="row">
          <div className="col-md-12 text-center">
            <h6 className='text-success fw-semibold mb-3 text-uppercase'>Our Exclusive Services for Ahmednagar ↔ Pune Taxi</h6>
            <h1 className='fw-bold display-5 lh-sm mb-3'>Exclusive Services For You<span className='text-success'>.</span></h1>
            <p className='text-muted'><b>Safe. Fast. Affordable </b>
              Experience <b>comfort and reliability</b> with the most trusted Ahmednagar to Pune Taxi Service.</p>
          </div>
        </div>
      </div>

      <WhyChooseUs />
    </>
  )
}

export default Home