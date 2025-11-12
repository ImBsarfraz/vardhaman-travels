import React, { useEffect } from 'react'
import AOS from "aos";
import "aos/dist/aos.css";

const AboutSection = () => {

    useEffect(() => {
        AOS.init({ duration: 1500, once: true });
    }, []);

    return (
        <>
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
        </>
    )
}

export default AboutSection