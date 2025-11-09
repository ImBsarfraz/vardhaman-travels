import React, { useEffect, useState } from "react";

const ProgressSection = () => {
    const metrics = [
        { label: "Taxi Quality", percent: 99.99 },
        { label: "Professional Driver", percent: 99.9 },
        { label: "Affordable Price", percent: 95 },
        { label: "Easy Booking", percent: 97 },
    ];

    const [progressValues, setProgressValues] = useState(
        metrics.map(() => 0)
    );

    useEffect(() => {
        const animation = setInterval(() => {
            setProgressValues((prev) =>
                prev.map((val, i) =>
                    val < metrics[i].percent ? val + 2 : metrics[i].percent
                )
            );
        }, 40);

        return () => clearInterval(animation);
    }, [metrics]);

    return (
        <>
            {metrics.map((item, index) => (
                <div key={index} className="mb-4">
                    <div className="d-flex justify-content-between fw-semibold mb-1">
                        <span>{item.label}</span>
                        <span className="text-muted small">{progressValues[index]}%</span>
                    </div>
                    <div className="progress" style={{ height: "0.7rem", borderRadius: "0.6rem" }}>
                        <div
                            className="progress-bar bg-success progress-bar-striped progress-bar-animated"
                            role="progressbar"
                            style={{
                                width: `${progressValues[index]}%`,
                                transition: "width 0.3s ease-in-out",
                            }}
                            aria-valuenow={progressValues[index]}
                            aria-valuemin="0"
                            aria-valuemax="100"
                        ></div>
                    </div>
                </div>
            ))}
        </>
    );
};

export default ProgressSection;
