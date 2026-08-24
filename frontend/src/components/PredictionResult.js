"use client";

export default function PredictionCard({ prediction }) {

    const demand =
        prediction > 500000 ? "High" :
        prediction > 100000 ? "Medium" :
        "Low";

    return (

        <div className="card mt-4 border-success">

            <div className="card-body">

                <h3>🎯 Prediction Result</h3>

                <h1 className="text-success mt-3">

                    ₹ {Number(prediction).toLocaleString()}

                </h1>

                <hr />

                <p>

                    <strong>Demand Level:</strong>

                    {" "}

                    {demand}

                </p>

                <p>

                    <strong>Recommendation:</strong>

                    {

                        demand === "High"

                            ? "Increase inventory before demand rises."

                            : demand === "Medium"

                            ? "Maintain current inventory."

                            : "Reduce excess stock and monitor demand."

                    }

                </p>

            </div>

        </div>

    );

}