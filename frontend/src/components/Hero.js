"use client";

import { useRouter } from "next/navigation";
import {
  FaArrowRight,
  FaChartLine,
  FaRobot,
  FaDatabase,
  FaBrain
} from "react-icons/fa";

export default function Hero() {

  const router = useRouter();

  return (

    <section
      className="py-5"
      style={{
        background: "linear-gradient(135deg,#0F172A,#2563EB)",
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        color: "white"
      }}
    >

      <div className="container">

        <div className="row align-items-center">

          {/* Left */}

          <div className="col-lg-6">

            <span className="badge bg-light text-primary px-3 py-2 mb-3">

              🚀 AI Powered Retail Analytics

            </span>

            <h1
              className="fw-bold mb-4"
              style={{
                fontSize: "3.5rem",
                lineHeight: "1.2"
              }}
            >

              Predict Future Sales

              <br />

              Using

              <span className="text-warning">

                {" "}Machine Learning

              </span>

            </h1>

            <p
              className="lead mb-4"
              style={{
                color: "#E2E8F0"
              }}
            >

              A complete AI-powered Retail Sales Forecasting platform
              that helps businesses analyze revenue, monitor inventory,
              forecast sales, and make smarter business decisions.

            </p>

            <div className="d-flex gap-3 flex-wrap">

              <button
                className="btn btn-warning btn-lg px-4"
                onClick={() => router.push("/dashboard")}
              >

                Launch Dashboard

                <FaArrowRight className="ms-2"/>

              </button>

              <button
                className="btn btn-outline-light btn-lg px-4"
                onClick={() => router.push("/forecast")}
              >

                AI Forecast

              </button>

            </div>

            <div className="row mt-5">

              <div className="col-4">

                <h2 className="fw-bold">

                  10+

                </h2>

                <small>

                  Products

                </small>

              </div>

              <div className="col-4">

                <h2 className="fw-bold">

                  500+

                </h2>

                <small>

                  Customers

                </small>

              </div>

              <div className="col-4">

                <h2 className="fw-bold">

                  97%

                </h2>

                <small>

                  Prediction Accuracy

                </small>

              </div>

            </div>

          </div>

          {/* Right */}

          <div className="col-lg-6 mt-5 mt-lg-0">

            <div
              className="card border-0 shadow-lg"
              style={{
                borderRadius: "25px"
              }}
            >

              <div className="card-body p-5 text-dark">

                <h3 className="mb-4">

                  📊 Live Dashboard Preview

                </h3>

                <div className="row g-3">

                  <div className="col-6">

                    <div className="card bg-primary text-white">

                      <div className="card-body">

                        <FaChartLine size={30}/>

                        <h5 className="mt-3">

                          Revenue

                        </h5>

                        <h4>

                          ₹113,700

                        </h4>

                      </div>

                    </div>

                  </div>

                  <div className="col-6">

                    <div className="card bg-success text-white">

                      <div className="card-body">

                        <FaBrain size={30}/>

                        <h5 className="mt-3">

                          Profit

                        </h5>

                        <h4>

                          ₹22,700

                        </h4>

                      </div>

                    </div>

                  </div>

                  <div className="col-6">

                    <div className="card bg-warning">

                      <div className="card-body">

                        <FaRobot size={30}/>

                        <h5 className="mt-3">

                          AI Forecast

                        </h5>

                        <h4>

                          98%

                        </h4>

                      </div>

                    </div>

                  </div>

                  <div className="col-6">

                    <div className="card bg-info text-white">

                      <div className="card-body">

                        <FaDatabase size={30}/>

                        <h5 className="mt-3">

                          Products

                        </h5>

                        <h4>

                          10

                        </h4>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}