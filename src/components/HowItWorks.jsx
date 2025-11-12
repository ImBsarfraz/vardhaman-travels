import React, { useEffect, useState } from "react";
import { StepsData } from "../pages/MasterData";
import AOS from "aos";
import "aos/dist/aos.css";

const HowItWorks = () => {
    const [steps, setSteps] = useState([]);

    useEffect(() => {
        setSteps(StepsData);
        AOS.init({ duration: 1000, once: true });
    }, []);

    return (
        <section className="py-5 position-relative">
            <div className="container text-center">
                <div className="row justify-content-center">
                    {steps.map((step, index) => (
                        <div
                            key={step.id}
                            className="col-12 col-sm-6 col-lg-3 mb-5 d-flex flex-column align-items-center"
                            data-aos="fade-up"
                            data-aos-delay={index * 150}
                        >
                            {/* Step Number with glowing ring */}
                            <div
                                className="rounded-circle d-flex align-items-center justify-content-center position-relative shadow-lg step-icon-wrapper"
                                style={{
                                    width: "110px",
                                    height: "110px",
                                    background:
                                        "linear-gradient(135deg, #00b35a 0%, #004d25 100%)",
                                    color: "white",
                                    fontSize: "36px",
                                    position: "relative",
                                    transition: "transform 0.4s ease, box-shadow 0.4s ease",
                                }}
                            >
                                <i className={step.icon}></i>
                                <span
                                    className="position-absolute top-0 start-100 translate-middle badge bg-light text-success fw-bold border border-success shadow-sm"
                                    style={{
                                        width: "32px",
                                        height: "32px",
                                        borderRadius: "50%",
                                        fontSize: "14px",
                                        lineHeight: "28px",
                                    }}
                                >
                                    {index + 1}
                                </span>
                            </div>

                            {/* Step Title */}
                            <h5 className="fw-bold mt-4 mb-2">{step.title}</h5>

                            {/* Step Subtitle */}
                            <p className="text-muted px-3">{step.subtitle}</p>

                            {/* Animated underline */}
                            <div
                                className="underline mt-2"
                                style={{
                                    width: "60px",
                                    height: "3px",
                                    background:
                                        "linear-gradient(90deg, #00b35a, #004d25, #00b35a)",
                                    borderRadius: "4px",
                                    transition: "width 0.4s ease",
                                }}
                            ></div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Background gradient blur for visual perfection */}
            <div
                className="position-absolute top-50 start-50 translate-middle"
                style={{
                    width: "600px",
                    height: "600px",
                    background:
                        "radial-gradient(circle at center, rgba(0,179,90,0.15), transparent 70%)",
                    filter: "blur(90px)",
                    zIndex: "-1",
                }}
            ></div>
        </section>
    );
};

export default HowItWorks;
