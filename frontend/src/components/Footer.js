"use client";

import Link from "next/link";
import {
  FaChartLine,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp
} from "react-icons/fa";

export default function Footer() {

  const scrollTop = () => {

    window.scrollTo({

      top: 0,

      behavior: "smooth",

    });

  };

  return (

    <footer
      className="bg-dark text-white pt-5 pb-4"
      id="about"
    >

      <div className="container">

        <div className="row">

          {/* Company */}

          <div className="col-lg-4 mb-4">

            <h3 className="fw-bold">

              <FaChartLine className="me-2 text-primary" />

              Retail AI

            </h3>

            <p className="mt-3 text-light">

              AI-powered Retail Sales Forecasting platform built with
              Next.js, Flask, MySQL, and Machine Learning.

            </p>

          </div>

          {/* Quick Links */}

          <div className="col-lg-4 mb-4">

            <h5 className="fw-bold mb-3">

              Quick Links

            </h5>

            <ul className="list-unstyled">

              <li className="mb-2">

                <Link href="/" className="text-light">

                  Home

                </Link>

              </li>

              <li className="mb-2">

                <Link href="/dashboard" className="text-light">

                  Dashboard

                </Link>

              </li>

              <li className="mb-2">

                <Link href="/analytics" className="text-light">

                  Analytics

                </Link>

              </li>

              <li className="mb-2">

                <Link href="/forecast" className="text-light">

                  AI Forecast

                </Link>

              </li>

              <li>

                <Link href="/reports" className="text-light">

                  Reports

                </Link>

              </li>

            </ul>

          </div>

          {/* Contact */}

          <div className="col-lg-4 mb-4">

            <h5 className="fw-bold mb-3">

              Connect

            </h5>

            <div className="d-flex gap-3 fs-4">

              <FaGithub />

              <FaLinkedin />

              <FaEnvelope />

            </div>

            <button
              className="btn btn-primary mt-4"
              onClick={scrollTop}
            >

              <FaArrowUp className="me-2" />

              Back to Top

            </button>

          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center">

          <small>

            © 2026 Retail AI • Retail Sales Forecasting System

          </small>

        </div>

      </div>

    </footer>

  );

}