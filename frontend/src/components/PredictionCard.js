"use client";

import {
  FaRobot,
  FaChartLine,
  FaMoneyBillWave,
  FaBoxes,
  FaCheckCircle,
  FaArrowTrendUp
} from "react-icons/fa";

export default function PredictionCard({ prediction }) {

  const sales = Number(prediction);

  const demand =
    sales >= 500000
      ? "High"
      : sales >= 100000
      ? "Medium"
      : "Low";

  const estimatedProfit = sales * 0.20;

  const confidence =
    demand === "High"
      ? 98
      : demand === "Medium"
      ? 95
      : 90;

  const recommendation =
    demand === "High"
      ? "Increase inventory before demand rises."
      : demand === "Medium"
      ? "Maintain current inventory levels."
      : "Reduce excess stock and monitor demand.";

  const badgeColor =
    demand === "High"
      ? "success"
      : demand === "Medium"
      ? "warning text-dark"
      : "danger";

  return (

    <div className="card shadow-lg border-0 mt-4">

      <div className="card-body p-4">

        <div className="d-flex align-items-center mb-4">

          <div
            className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
            style={{
              width: 60,
              height: 60,
              fontSize: 28
            }}
          >
            <FaRobot />
          </div>

          <div className="ms-3">

            <h3 className="mb-0">
              AI Prediction Result
            </h3>

            <small className="text-muted">
              Machine Learning Sales Forecast
            </small>

          </div>

        </div>

        <div className="text-center mb-4">

          <h6 className="text-muted">
            Predicted Sales
          </h6>

          <h1
            className="fw-bold text-success"
            style={{ fontSize: "48px" }}
          >
            ₹ {sales.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })}
          </h1>

        </div>

        <div className="row text-center g-3">

          <div className="col-md-3">

            <div className="border rounded p-3 h-100">

              <FaChartLine
                size={30}
                className="text-primary mb-2"
              />

              <h6>Demand</h6>

              <span className={`badge bg-${badgeColor}`}>
                {demand}
              </span>

            </div>

          </div>

          <div className="col-md-3">

            <div className="border rounded p-3 h-100">

              <FaMoneyBillWave
                size={30}
                className="text-success mb-2"
              />

              <h6>Est. Profit</h6>

              <strong>

                ₹{" "}

                {estimatedProfit.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2
                })}

              </strong>

            </div>

          </div>

          <div className="col-md-3">

            <div className="border rounded p-3 h-100">

              <FaArrowTrendUp
                size={30}
                className="text-warning mb-2"
              />

              <h6>Confidence</h6>

              <span className="badge bg-primary">
                {confidence}%
              </span>

            </div>

          </div>

          <div className="col-md-3">

            <div className="border rounded p-3 h-100">

              <FaBoxes
                size={30}
                className="text-info mb-2"
              />

              <h6>Inventory</h6>

              <strong>

                {demand === "High"
                  ? "Increase"
                  : demand === "Medium"
                  ? "Maintain"
                  : "Reduce"}

              </strong>

            </div>

          </div>

        </div>

        <hr className="my-4" />

        <div className="alert alert-light border">

          <div className="d-flex">

            <FaCheckCircle
              className="text-success me-2 mt-1"
            />

            <div>

              <h5 className="mb-2">
                Recommendation
              </h5>

              <p className="mb-0">

                {recommendation}

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}