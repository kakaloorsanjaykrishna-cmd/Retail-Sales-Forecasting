"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaChartLine } from "react-icons/fa";

export default function LandingNavbar() {

    const router = useRouter();

    return (

        <nav
            className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top"
        >

            <div className="container">

                <Link
                    href="/"
                    className="navbar-brand fw-bold fs-4 d-flex align-items-center"
                >

                    <FaChartLine
                        className="text-primary me-2"
                        size={28}
                    />

                    Retail AI

                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >

                    <span className="navbar-toggler-icon"></span>

                </button>

                <div
                    className="collapse navbar-collapse"
                    id="navbarNav"
                >

                    <ul className="navbar-nav ms-auto align-items-lg-center">

                        <li className="nav-item">

                            <a
                                href="#features"
                                className="nav-link"
                            >
                                Features
                            </a>

                        </li>

                        <li className="nav-item">

                            <a
                                href="#statistics"
                                className="nav-link"
                            >
                                Statistics
                            </a>

                        </li>

                        <li className="nav-item">

                            <a
                                href="#forecast"
                                className="nav-link"
                            >
                                Forecast
                            </a>

                        </li>

                        <li className="nav-item">

                            <a
                                href="#technology"
                                className="nav-link"
                            >
                                Technology
                            </a>

                        </li>

                        <li className="nav-item">

                            <a
                                href="#about"
                                className="nav-link"
                            >
                                About
                            </a>

                        </li>

                        <li className="nav-item ms-lg-3">

                            <button
                                className="btn btn-primary px-4"
                                onClick={() => router.push("/dashboard")}
                            >

                                Launch Dashboard

                            </button>

                        </li>

                    </ul>

                </div>

            </div>

        </nav>

    );

}