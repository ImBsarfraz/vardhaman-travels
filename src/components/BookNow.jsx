import React from 'react'

const BookNow = () => {
    return (
        <>
            <div className="container-fluid py-5 text-light" style={{
          background:
            'linear-gradient(135deg, #004d25 0%, #00b35a 100%)',
        }}>
                <div className="row align-items-center">
                    {/* Left Image Section */}
                    <div
                        className="col-md-6 text-center mb-4 mb-md-0"
                        data-aos="fade-right"
                        data-aos-duration="1000"
                    >
                        <img
                            src="./assets/ahmednagar to pune book.png"
                            alt="Ahmednagar to Pune"
                            className="img-fluid rounded-3 shadow-lg booking-image"
                            style={{
                                maxWidth: "100%",
                                borderRadius: "20px",
                                transition: "transform 0.4s ease, box-shadow 0.4s ease",
                            }}
                        />
                    </div>

                    {/* Right Content Section */}
                    <div
                        className="col-md-6"
                        data-aos="fade-left"
                        data-aos-duration="1000"
                    >
                        <h6 className="text-warning fw-semibold text-uppercase mb-3">
                            Vardhaman Cab/Taxi Service On One Click
                        </h6>
                        <h1 className="fw-bold mb-3">
                            Book Now, <span className="text-warning">Pay Later!.</span>
                        </h1>
                        <p className="text-light opacity-75 mb-4" style={{ lineHeight: "1.8" }}>
                            Book your ride with <b>no advance payment</b>. Pay directly to the driver once your journey is complete.
                            Choose your preferred payment mode — <b>UPI, GPay, Card, or Cash</b>.
                            Enjoy <b>hassle-free booking</b> and smooth rides every time.
                        </p>

                        <button className="btn btn-warning px-4 py-2 fw-semibold shadow-sm">
                            <i className="fa-solid fa-taxi me-2"></i> Book Your Taxi
                        </button>
                    </div>
                </div>
            </div>

        </>
    )
}

export default BookNow