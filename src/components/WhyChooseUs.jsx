import React, { useEffect, useState } from "react";
import { ServicesData } from "../pages/MasterData";

const WhyChooseUs = () => {
    const [services, setServices] = useState([]);

    useEffect(() => {
        setServices(ServicesData);
    }, [services]);

    return (
        <>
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
            <div className="container p-5">
                <div className="row g-4">
                    {services.map((service, index) => (
                        <div className="col-md-4" key={index}>
                            <div
                                className={`card border border-success h-100 text-center p-4 hover-success`}
                                style={{
                                    borderRadius: "15px",
                                    transition:
                                        "all 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease",
                                }}
                            >
                                <div className="icon-container mb-3">
                                    <i
                                        className={`${service.icon} fs-1 text-success mb-3`}
                                        style={{ transition: "transform 0.3s ease, color 0.3s ease" }}
                                    ></i>
                                </div>
                                <h4 className="fw-bold mb-2 text-success">{service.title}</h4>
                                <p className="text-secondary">{service.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>

    );
};

export default WhyChooseUs;
