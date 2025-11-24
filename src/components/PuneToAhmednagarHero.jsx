import React, { useEffect } from 'react'
import AOS from "aos";
import "aos/dist/aos.css";

const PuneToAhmednagarHero = () => {

  useEffect(() => {
      AOS.init({ duration: 1500, once: true });
    }, []);

    return (
        <>
            <div className="row align-items-center px-4">
                {/* Text Section */}
                <div className="col-md-6" data-aos="fade-right">
                    <h6 className="text-uppercase text-success fw-semibold mb-2">
                        <i className="fa-solid fa-taxi me-2"></i>Vardhaman — Most Trusted Cab
                    </h6>
                    <h1 className="fw-bold display-5 lh-sm mb-3">
                        Ahmednagar <span className="text-success">→</span> Aurangabad <br />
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
        </>
    )
}

export default PuneToAhmednagarHero