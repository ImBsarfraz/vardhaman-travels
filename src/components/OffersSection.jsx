import React, { useEffect, useState } from 'react'
import { OurOffers } from '../pages/MasterData';
import AOS from "aos";
import "aos/dist/aos.css";


const OffersSection = () => {
    const [offerData, setOfferData] = useState([]);

    useEffect(() => {
        AOS.init({ duration: 1500, once: true });
        setOfferData(OurOffers);
    }, []);

    return (
        <>
            <div className="container p-5">
                <div className="row g-4">
                    {offerData.map((offer, index) => (
                        <div className="col-md-4" key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                            <div className="card border-0 shadow-lg h-100 text-center rounded-4 p-4 offer-card">
                                <div className="mb-4">
                                    <div className="rounded-circle bg-success bg-opacity-10 p-3 mx-auto">
                                        <i className={`${offer.icon} text-success fs-1`}></i>
                                    </div>
                                </div>
                                <h4 className="fw-bold text-dark mb-3">{offer.title}</h4>
                                <p className="text-muted">{offer.description}</p>
                                <div className="d-flex justify-content-center gap-3 mt-3 flex-wrap">
                                    {offer.icons.map((subIcon, i) => (
                                        <i key={i} className={`${subIcon} text-success fs-4`}></i>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default OffersSection