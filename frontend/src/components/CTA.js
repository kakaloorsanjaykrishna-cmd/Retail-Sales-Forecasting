"use client";

import { useRouter } from "next/navigation";
import { FaArrowRight } from "react-icons/fa";

export default function CTA() {

    const router = useRouter();

    return (

        <section
            className="py-5"
            style={{
                background: "linear-gradient(135deg,#2563EB,#1E40AF)"
            }}
        >

            <div className="container text-center text-white">

                <h2 className="fw-bold mb-3">

                    Ready to Explore Retail AI?

                </h2>

                <p className="lead mb-4">

                    Discover AI-powered sales forecasting, analytics,
                    and business insights with our Retail Sales
                    Forecasting platform.

                </p>

                <button
                    className="btn btn-warning btn-lg px-5"
                    onClick={() => router.push("/dashboard")}
                >

                    Launch Dashboard

                    <FaArrowRight className="ms-2" />

                </button>

            </div>

        </section>

    );

}