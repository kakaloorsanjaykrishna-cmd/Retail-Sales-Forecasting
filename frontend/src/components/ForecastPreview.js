"use client";

import { useRouter } from "next/navigation";
import {
  FaRobot,
  FaChartLine,
  FaCheckCircle,
  FaBoxes,
  FaArrowRight
} from "react-icons/fa";

export default function ForecastPreview() {

    const router = useRouter();

    return (

<section
id="forecast"
className="py-5"
style={{
background:"#EEF4FF"
}}
>

<div className="container">

<div className="row align-items-center">

{/* LEFT */}

<div className="col-lg-6">

<span className="badge bg-primary mb-3">

🤖 AI Prediction Engine

</span>

<h2 className="fw-bold mb-4">

Predict Future Retail Sales

with Artificial Intelligence

</h2>

<p className="text-muted mb-4">

Our Machine Learning model analyzes product demand,
pricing, promotions, holidays, seasonal trends,
and inventory levels to forecast future sales
with high accuracy.

</p>

<div className="row g-3">

<div className="col-6">

<div className="card border-0 shadow-sm">

<div className="card-body text-center">

<FaChartLine
size={35}
className="text-primary"
/>

<h5 className="mt-3">

98%

</h5>

<small>

Prediction Accuracy

</small>

</div>

</div>

</div>

<div className="col-6">

<div className="card border-0 shadow-sm">

<div className="card-body text-center">

<FaCheckCircle
size={35}
className="text-success"
/>

<h5 className="mt-3">

97%

</h5>

<small>

Confidence

</small>

</div>

</div>

</div>

</div>

<button
className="btn btn-primary btn-lg mt-4"
onClick={()=>router.push("/forecast")}
>

Try AI Forecast

<FaArrowRight className="ms-2"/>

</button>

</div>

{/* RIGHT */}

<div className="col-lg-6 mt-5 mt-lg-0">

<div
className="card border-0 shadow-lg"
style={{
borderRadius:"20px"
}}
>

<div className="card-body p-5">

<div className="d-flex align-items-center mb-4">

<div
className="bg-primary rounded-circle d-flex align-items-center justify-content-center"
style={{
width:60,
height:60
}}
>

<FaRobot
size={28}
color="white"
/>

</div>

<div className="ms-3">

<h4 className="mb-0">

Prediction Result

</h4>

<small className="text-muted">

AI Forecast Summary

</small>

</div>

</div>

<hr/>

<h6 className="text-muted">

Predicted Sales

</h6>

<h1
className="text-success fw-bold"
>

₹98,240

</h1>

<div className="row mt-4">

<div className="col-6">

<h6>

Demand

</h6>

<span className="badge bg-success">

High

</span>

</div>

<div className="col-6">

<h6>

Confidence

</h6>

<span className="badge bg-primary">

97%

</span>

</div>

</div>

<hr/>

<div className="d-flex justify-content-between">

<div>

<h6>

Expected Profit

</h6>

<h5>

₹22,540

</h5>

</div>

<div>

<h6>

Inventory

</h6>

<div className="d-flex align-items-center">

<FaBoxes
className="text-warning me-2"
/>

Increase

</div>

</div>

</div>

<div
className="alert alert-success mt-4 mb-0"
>

✅ Recommendation:

Increase inventory before demand rises.

</div>

</div>

</div>

</div>

</div>

</div>

</section>

);

}