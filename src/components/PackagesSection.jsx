import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { PackagesData } from "../pages/MasterData";

const PackagesSection = () => {
    const [packages, setPackages] = useState([]);

    useEffect(() => {
        setPackages(PackagesData);
    }, [packages]);

    const colorMap = {
        success: "text-success",
        primary: "text-primary",
        purple: "text-purple",
    };

    return (
        <>
            <div className="container p-5">
                <div className="row g-4">
                    {packages.map((pkg, index) => (
                        <div className="col-md-4 shadow" key={index}>
                            <div className="card h-100 border-0">
                                <div className="card-body p-4">
                                    <h4 className="fw-bold mb-2">{pkg.title}</h4>
                                    <p className="small mb-3">
                                        {pkg.emoji} <strong>Best For:</strong> {pkg.bestFor}
                                    </p>
                                    <ul className="list-unstyled mb-4">
                                        {pkg.features.map((feat, i) => (
                                            <li key={i} className="mb-2 d-flex align-items-start">
                                                <i
                                                    className={`fa-solid fa-circle-check me-2 mt-1 ${pkg.color === "purple"
                                                        ? "text-purple"
                                                        : `text-${pkg.color}`
                                                        }`}
                                                ></i>
                                                <span>{feat}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="d-flex flex-column gap-2">
                                        <a
                                            href="tel:+917277290290"
                                            className={`btn btn-outline-${pkg.color === "purple" ? "secondary" : pkg.color
                                                } rounded-pill fw-semibold`}
                                        >
                                            <i className="fa-solid fa-phone me-2"></i>
                                            {pkg.contact}
                                        </a>
                                        <a
                                            href="https://wa.me/917277290290"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`btn btn-${pkg.color === "purple" ? "secondary" : pkg.color
                                                } rounded-pill fw-semibold text-white`}
                                        >
                                            <i className="fa-brands fa-whatsapp me-2"></i>
                                            {pkg.whatsapp}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>

    );
};

export default PackagesSection;
