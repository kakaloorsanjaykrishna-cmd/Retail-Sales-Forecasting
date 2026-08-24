"use client";

import {
  FaRobot,
  FaChartLine,
  FaBoxes,
  FaUsers,
  FaStore,
  FaFileAlt
} from "react-icons/fa";

const features = [
  {
    icon: <FaRobot size={40} className="text-primary" />,
    title: "AI Sales Forecasting",
    description:
      "Predict future retail sales using a Machine Learning model with high accuracy.",
  },
  {
    icon: <FaChartLine size={40} className="text-success" />,
    title: "Business Analytics",
    description:
      "Analyze revenue, profit, sales trends, and business performance using interactive charts.",
  },
  {
    icon: <FaBoxes size={40} className="text-warning" />,
    title: "Inventory Management",
    description:
      "Track products, monitor stock levels, and receive low-stock alerts.",
  },
  {
    icon: <FaUsers size={40} className="text-info" />,
    title: "Customer Management",
    description:
      "Manage customer information and analyze purchasing behavior.",
  },
  {
    icon: <FaStore size={40} className="text-danger" />,
    title: "Store Management",
    description:
      "Manage multiple retail stores and compare their business performance.",
  },
  {
    icon: <FaFileAlt size={40} className="text-secondary" />,
    title: "Reports & Insights",
    description:
      "Generate reports, export business data, and gain valuable insights.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="py-5"
      style={{ background: "#F8FAFC" }}
    >
      <div className="container">

        <div className="text-center mb-5">

          <h2 className="fw-bold">
            Powerful Features
          </h2>

          <p className="text-muted">
            Everything you need to manage retail operations and forecast future sales.
          </p>

        </div>

        <div className="row g-4">

          {features.map((feature, index) => (

            <div
              key={index}
              className="col-lg-4 col-md-6"
            >

              <div
                className="card border-0 shadow-sm h-100 feature-card"
                style={{
                  borderRadius: "18px",
                  transition: ".3s"
                }}
              >

                <div className="card-body p-4 text-center">

                  <div className="mb-4">

                    {feature.icon}

                  </div>

                  <h4 className="mb-3">

                    {feature.title}

                  </h4>

                  <p className="text-muted">

                    {feature.description}

                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}