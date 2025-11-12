import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { DestinationsData } from "../pages/MasterData";

const DestinationsSection = () => {
    const [destinations, setDestinations] = useState([]);

    useEffect(() => {
        AOS.init({ duration: 800, once: true });
        setDestinations(DestinationsData);
    }, []);

    return (
        <section className="py-5 bg-light" id="destinations">
            <div className="container text-center">
                <h6 className="text-success text-uppercase fw-semibold mb-2">
                    Top Routes
                </h6>
                <h2 className="fw-bold mb-4">Popular <span className="text-success">Destinations</span></h2>

                <div className="row g-4">
                    {destinations.map((item, index) => (
                        <div
                            className="col-md-6 col-lg-3"
                            key={index}
                            data-aos="fade-up"
                            data-aos-delay={index * 150}
                        >
                            <div className="card border-0 shadow-sm h-100 destination-card">
                                <img
                                    src={item.image}
                                    className="card-img-top rounded-top"
                                    alt={item.title}
                                />
                                <div className="card-body">
                                    <h5 className="fw-bold d-flex align-items-center justify-content-center gap-2">
                                         {item.title}
                                    </h5>
                                    <p className="text-muted small mt-2">{item.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DestinationsSection;