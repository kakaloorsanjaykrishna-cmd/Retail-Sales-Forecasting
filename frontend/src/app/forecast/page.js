"use client";

import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import ForecastForm from "../../components/ForecastForm";

export default function ForecastPage() {

    return (

        <div className="d-flex">

            <Sidebar />

            <div className="flex-grow-1">

                <Navbar />

                <div className="container-fluid p-4">

                    <div className="mb-4">

                        <h2>🤖 AI Sales Forecast</h2>

                        <p className="text-muted">
                            Predict future retail sales using the trained Machine Learning model.
                        </p>

                    </div>

                    <ForecastForm />

                </div>

            </div>

        </div>

    );

}