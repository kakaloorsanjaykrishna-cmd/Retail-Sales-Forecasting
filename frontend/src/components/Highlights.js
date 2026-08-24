"use client";

import {
  FaRobot,
  FaChartLine,
  FaDatabase,
  FaCloud,
  FaMobileAlt,
  FaShieldAlt
} from "react-icons/fa";

const highlights = [
  {
    icon: <FaRobot size={45} className="text-primary" />,
    title: "AI Sales Forecasting",
    description:
      "Predict future sales using Machine Learning with high accuracy.",
  },
  {
    icon: <FaChartLine size={45} className="text-success" />,
    title: "Interactive Analytics",
    description:
      "Visualize revenue, profit, inventory, and sales using dynamic charts.",
  },
  {
    icon: <FaDatabase size={45} className="text-warning" />,
    title: "MySQL Database",
    description:
      "Secure relational database for products, customers, stores, and sales.",
  },
  {
    icon: <FaCloud size={45} className="text-info" />,
    title: "REST API",
    description:
      "Powerful Flask REST APIs connect the frontend and backend seamlessly.",
  },
  {
    icon: <FaMobileAlt size={45} className="text-danger" />,
    title: "Responsive UI",
    description:
      "Optimized experience across desktop, tablet, and mobile devices.",
  },
  {
    icon: <FaShieldAlt size={45} className="text-secondary" />,
    title: "Enterprise Ready",
    description:
      "Scalable architecture with analytics, reporting, and forecasting.",
  },
];

export default function Highlights() {
  return (
    <section
      id="highlights"
      className="py-5"
      style={{ background: "#F8FAFC" }}
    >
      <div className="container">

        <div className="text-center mb-5">

          <h2 className="fw-bold">
            Project Highlights
          </h2>

          <p className="text-muted">
            Explore the key capabilities of the Retail Sales Forecasting System.
          </p>

        </div>

        <div className="row g-4">

          {highlights.map((item, index) => (

            <div
              className="col-lg-4 col-md-6"
              key={index}
            >

              <div className="card border-0 shadow-sm h-100 feature-card">

                <div className="card-body p-4 text-center">

                  <div className="mb-3">

                    {item.icon}

                  </div>

                  <h4 className="mb-3">

                    {item.title}

                  </h4>

                  <p className="text-muted">

                    {item.description}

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