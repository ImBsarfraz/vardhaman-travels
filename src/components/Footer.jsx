import React from "react";

const Footer = () => {
    return (
        <footer className="bg-dark text-light pt-5 pb-3">
            <div className="container">
                <div className="row">
                    {/* Address Section */}
                    <div className="col-md-4 mb-4">
                        <h5 className="text-success mb-3">
                            <i className="fa-solid fa-location-dot me-2"></i>Address
                        </h5>
                        <p className="mb-0">
                            State Bank Chowk, Opposite Royal Ice Cream,
                            <br />
                            Ahmednagar - 414001
                        </p>
                    </div>

                    {/* Contact Section */}
                    <div className="col-md-4 mb-4">
                        <h5 className="text-success mb-3">
                            <i className="fa-solid fa-phone me-2"></i>Contact
                        </h5>
                        <p className="mb-1">
                            <i className="fa-solid fa-envelope me-2 text-success"></i>
                            <a
                                href="mailto:shahrukb78@gmail.com"
                                className="text-light text-decoration-none"
                            >
                                shahrukb78@gmail.com
                            </a>
                        </p>
                        <p className="mb-1">
                            <i className="fa-solid fa-phone-volume me-2 text-success"></i>
                            <a
                                href="tel:+917277290290"
                                className="text-light text-decoration-none"
                            >
                                (+91) 7277290290
                            </a>
                        </p>
                        <p>
                            <i className="fa-solid fa-phone-volume me-2 text-success"></i>
                            <a
                                href="tel:+919096180205"
                                className="text-light text-decoration-none"
                            >
                                (+91) 9096180205
                            </a>
                        </p>
                    </div>

                    {/* Work Section */}
                    <div className="col-md-4 mb-4">
                        <h5 className="text-success mb-3">
                            <i className="fa-solid fa-clock me-2"></i>Work
                        </h5>
                        <p className="mb-0">Available <strong>24 × 7</strong></p>
                        <p className="text-secondary">Book anytime, anywhere!</p>
                        <button className="btn btn-success mt-2">
                            <a
                                href="tel:+917277290290"
                                className="text-white text-decoration-none"
                            >
                                <i className="fa-solid fa-taxi me-2"></i>Book a Ride
                            </a>
                        </button>
                    </div>
                </div>

                {/* Divider */}
                <hr className="border-success opacity-50" />

                {/* Bottom Section */}
                <div className="text-center">
                    <p className="mb-0 text-secondary">
                        © {new Date().getFullYear()} Vardhaman Cab Service — All Rights
                        Reserved.
                    </p>
                    <p className="small mt-1">
                        Designed & Developed by{" "}
                        <a className="text-success fw-semibold" style={{textDecoration: "none"}} href="https://official-sarfraz-website.vercel.app">Sarfraz Bagwan</a>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
