"use client";

import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import {
  FaRobot,
  FaDatabase,
  FaChartLine,
  FaCode,
  FaServer,
  FaBrain
} from "react-icons/fa";

export default function About() {

  return (

    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Navbar />

        <div className="container-fluid p-4">

          <h2 className="mb-4">
            📖 About Retail Sales Forecasting
          </h2>

          {/* Project Overview */}

          <div className="card shadow border-0 mb-4">

            <div className="card-body">

              <h4>📌 Project Overview</h4>

              <p className="mt-3">

                Retail Sales Forecasting is an AI-powered business analytics
                system that predicts future retail sales using Machine Learning.
                It enables businesses to analyze sales performance, monitor
                products, manage stores, and make data-driven decisions.

              </p>

            </div>

          </div>

          {/* Technologies */}

          <div className="row g-4">

            <div className="col-md-6">

              <div className="card shadow border-0 h-100">

                <div className="card-body">

                  <h4>
                    <FaCode className="text-primary me-2"/>
                    Frontend
                  </h4>

                  <ul className="mt-3">

                    <li>Next.js</li>

                    <li>React.js</li>

                    <li>Bootstrap 5</li>

                    <li>Recharts</li>

                    <li>Axios</li>

                  </ul>

                </div>

              </div>

            </div>

            <div className="col-md-6">

              <div className="card shadow border-0 h-100">

                <div className="card-body">

                  <h4>
                    <FaServer className="text-success me-2"/>
                    Backend
                  </h4>

                  <ul className="mt-3">

                    <li>Python Flask</li>

                    <li>REST API</li>

                    <li>MySQL</li>

                    <li>Flask-CORS</li>

                  </ul>

                </div>

              </div>

            </div>

          </div>

          {/* ML */}

          <div className="card shadow border-0 mt-4">

            <div className="card-body">

              <h4>
                <FaBrain className="text-warning me-2"/>
                Machine Learning
              </h4>

              <p className="mt-3">

                The prediction engine uses a trained Random Forest Regression
                model to forecast future sales based on:

              </p>

              <ul>

                <li>Product</li>

                <li>Store</li>

                <li>Quantity</li>

                <li>Unit Price</li>

                <li>Discount</li>

                <li>Promotion</li>

                <li>Holiday</li>

                <li>Month</li>

                <li>Day of Week</li>

              </ul>

            </div>

          </div>

          {/* Features */}

          <div className="card shadow border-0 mt-4">

            <div className="card-body">

              <h4>
                <FaChartLine className="text-danger me-2"/>
                Features
              </h4>

              <div className="row mt-3">

                <div className="col-md-6">

                  <ul>

                    <li>Dashboard</li>

                    <li>Products Management</li>

                    <li>Sales Management</li>

                    <li>Customers</li>

                    <li>Stores</li>

                  </ul>

                </div>

                <div className="col-md-6">

                  <ul>

                    <li>AI Sales Forecast</li>

                    <li>Business Analytics</li>

                    <li>Revenue Charts</li>

                    <li>Profit Analysis</li>

                    <li>Inventory Monitoring</li>

                  </ul>

                </div>

              </div>

            </div>

          </div>

          {/* Database */}

          <div className="card shadow border-0 mt-4">

            <div className="card-body">

              <h4>
                <FaDatabase className="text-info me-2"/>
                Database
              </h4>

              <p className="mt-3">

                The project stores product, sales, customer, store,
                category, inventory, and forecasting data in a MySQL
                relational database.

              </p>

            </div>

          </div>

          {/* Footer */}

          <div className="text-center mt-5">

            <h5>

              <FaRobot className="text-primary me-2"/>

              Retail Sales Forecasting

            </h5>

            <p className="text-muted">

              AI-Powered Retail Analytics & Sales Prediction System

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}