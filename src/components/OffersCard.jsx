import React, { useEffect, useState } from 'react'
import { CardData } from '../pages/MasterData';
import AOS from "aos";
import "aos/dist/aos.css";


const OffersCard = () => {
    const [cardData, setCardData] = useState([]);

    useEffect(() => {
        AOS.init({ duration: 1500, once: true });
        setCardData(CardData);
    }, []);

    return (
        <>
            <div className="container p-5">
                <div className="row g-4">
                    {cardData.map((data, index) => (
                        <div className="col-md-4" key={index} data-aos="zoom-in">
                            <div className="card shadow-lg border-0 h-100 rounded-4 overflow-hidden">
                                <img src={data.image} className="card-img-top" alt={data.title} />
                                <div className="card-body text-center">
                                    <h5 className="fw-semibold text-dark mt-2">{data.title}</h5>
                                    <p>{data.description}</p>
                                    <button className="btn btn-success mt-3 px-4">
                                        <i className="fa-solid fa-car-side me-2"></i>Book Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default OffersCard