"use client";

import { useState } from "react";
import API from "../services/api";
import PredictionResult from "./PredictionResult";

export default function ForecastForm() {

    const [form, setForm] = useState({
        product_id: 1,
        store_id: 1,
        quantity: 1,
        unit_price: 65000,
        discount: 0,
        promotion: 0,
        holiday: 0,
        month: 8,
        day_of_week: 6
    });

    const [prediction, setPrediction] = useState(null);

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: Number(e.target.value)
        });

    };

    const predict = async () => {

        try {

            const res = await API.post("/predict", form);

            setPrediction(res.data.predicted_sales);

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="card shadow border-0 p-4">

            <div className="row">

                <div className="col-md-6 mb-3">
                    <label>Product ID</label>
                    <input className="form-control" name="product_id" value={form.product_id} onChange={handleChange}/>
                </div>

                <div className="col-md-6 mb-3">
                    <label>Store ID</label>
                    <input className="form-control" name="store_id" value={form.store_id} onChange={handleChange}/>
                </div>

                <div className="col-md-6 mb-3">
                    <label>Quantity</label>
                    <input className="form-control" name="quantity" value={form.quantity} onChange={handleChange}/>
                </div>

                <div className="col-md-6 mb-3">
                    <label>Unit Price</label>
                    <input className="form-control" name="unit_price" value={form.unit_price} onChange={handleChange}/>
                </div>

                <div className="col-md-4 mb-3">
                    <label>Discount (%)</label>
                    <input className="form-control" name="discount" value={form.discount} onChange={handleChange}/>
                </div>

                <div className="col-md-4 mb-3">
                    <label>Promotion</label>
                    <select className="form-select" name="promotion" value={form.promotion} onChange={handleChange}>
                        <option value={0}>No</option>
                        <option value={1}>Yes</option>
                    </select>
                </div>

                <div className="col-md-4 mb-3">
                    <label>Holiday</label>
                    <select className="form-select" name="holiday" value={form.holiday} onChange={handleChange}>
                        <option value={0}>No</option>
                        <option value={1}>Yes</option>
                    </select>
                </div>

                <div className="col-md-6 mb-3">
                    <label>Month</label>
                    <input className="form-control" name="month" value={form.month} onChange={handleChange}/>
                </div>

                <div className="col-md-6 mb-3">
                    <label>Day of Week</label>
                    <input className="form-control" name="day_of_week" value={form.day_of_week} onChange={handleChange}/>
                </div>

            </div>

            <button
                className="btn btn-primary mt-3"
                onClick={predict}
            >
                Predict Sales
            </button>

            {prediction && (

                <PredictionResult prediction={prediction}/>

            )}

        </div>

    );

}