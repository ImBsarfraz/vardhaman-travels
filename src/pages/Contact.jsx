import React from "react";

const Contact = () => {
  return (
    <section
      className="contact-section position-relative overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(135deg, #004d25 0%, #00b35a 100%)",
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        paddingTop: "80px",
        paddingBottom: "80px",
      }}
    >
      {/* Animated Floating Lights */}
      <div
        className="position-absolute rounded-circle bg-white opacity-25"
        style={{
          width: "250px",
          height: "250px",
          top: "10%",
          left: "5%",
          filter: "blur(120px)",
          animation: "floatLight 10s infinite alternate ease-in-out",
        }}
      ></div>
      <div
        className="position-absolute rounded-circle bg-warning opacity-25"
        style={{
          width: "250px",
          height: "250px",
          bottom: "10%",
          right: "10%",
          filter: "blur(100px)",
          animation: "floatLight 8s infinite alternate-reverse ease-in-out",
        }}
      ></div>

      <div className="container position-relative z-3">
        <div className="text-center mb-5">
          <h6 className="text-uppercase fw-semibold text-warning mb-2">
            Get in Touch
          </h6>
          <h1 className="display-5 fw-bold text-white mb-3">
            Contact <span className="text-warning">Vardhaman Travels</span>
          </h1>
          <p className="lead text-light opacity-75">
            We’re just a call or message away — ensuring your journey is always
            smooth, safe, and on time.
          </p>
        </div>

        <div className="row g-5 align-items-center">
          {/* Contact Details */}
          <div className="col-lg-5">
            <div
              className="p-4 rounded-4 shadow-lg"
              style={{
                background: "rgba(255,255,255,0.1)",
                backdropFilter: "blur(12px)",
              }}
            >
              <h4 className="fw-bold mb-4 text-white">
                <i className="fa-solid fa-circle-nodes me-2 text-warning"></i>
                Let's Connect
              </h4>

              <div className="mb-4 d-flex align-items-start">
                <div
                  className="icon bg-warning text-dark rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{ width: "55px", height: "55px" }}
                >
                  <i className="fa-solid fa-location-dot fs-4"></i>
                </div>
                <div>
                  <h6 className="fw-semibold">Address</h6>
                  <p className="text-light opacity-75 mb-0">
                    State Bank Chowk, Opp. Royal Ice Cream, <br /> Ahmednagar -
                    41001
                  </p>
                </div>
              </div>

              <div className="mb-4 d-flex align-items-start">
                <div
                  className="icon bg-warning text-dark rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{ width: "55px", height: "55px" }}
                >
                  <i className="fa-solid fa-phone-volume fs-4"></i>
                </div>
                <div>
                  <h6 className="fw-semibold">Phone</h6>
                  <p className="text-light opacity-75 mb-0">
                    <a
                      href="tel:+917277290290"
                      className="text-light text-decoration-none"
                    >
                      (+91) 7277290290
                    </a>
                  </p>
                </div>
              </div>

              <div className="d-flex align-items-start">
                <div
                  className="icon bg-warning text-dark rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{ width: "55px", height: "55px" }}
                >
                  <i className="fa-solid fa-envelope fs-4"></i>
                </div>
                <div>
                  <h6 className="fw-semibold">Email</h6>
                  <p className="text-light opacity-75 mb-0">
                    <a
                      href="mailto:vardhamantravel290@gmail.com"
                      className="text-light text-decoration-none"
                    >
                      vardhamantravel290@gmail.com
                    </a>
                  </p>
                </div>
              </div>

              {/* Floating Taxi Animation */}
              <div className="text-center mt-5">
                <i
                  className="fa-solid fa-taxi text-warning"
                  style={{
                    fontSize: "60px",
                    animation: "moveTaxi 4s infinite ease-in-out",
                  }}
                ></i>
                <p className="mt-3 mb-0 text-light opacity-75">
                  “Your ride, our responsibility.”
                </p>
              </div>
            </div>
          </div>

          {/* Google Map */}
          <div className="col-lg-7">
            <div
              className="rounded-4 overflow-hidden shadow-lg border border-warning"
              style={{
                minHeight: "400px",
                boxShadow: "0 0 40px rgba(255,255,255,0.15)",
              }}
            >
              <iframe
                src="https://www.google.com/maps?q=State+Bank+Chowk,+Ahmednagar&output=embed"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Ahmednagar Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
