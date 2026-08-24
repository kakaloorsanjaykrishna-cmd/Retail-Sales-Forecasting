"use client";

import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import API from "../../services/api";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function Dashboard() {
  const [stats, setStats] = useState({
    total_products: 0,
    total_customers: 0,
    total_stores: 0,
    total_sales: 0,
    total_revenue: 0,
    total_profit: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/dashboard");

      console.log(res.data);

      setStats(res.data);
    } catch (err) {
      console.error("Dashboard Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const revenueData = [
    {
      name: "Revenue",
      value: stats.total_revenue,
    },
    {
      name: "Profit",
      value: stats.total_profit,
    },
  ];

  const categoryData = [
    { name: "Products", value: stats.total_products },
    { name: "Customers", value: stats.total_customers },
    { name: "Stores", value: stats.total_stores },
    { name: "Sales", value: stats.total_sales },
  ];

  const COLORS = [
    "#3b82f6",
    "#10b981",
    "#f59e0b",
    "#ef4444",
  ];

  if (loading) {
    return (
      <div className="d-flex">
        <Sidebar />
        <div className="flex-grow-1">
          <Navbar />
          <div className="container-fluid p-4">
            <h3>Loading Dashboard...</h3>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Navbar />

        <div className="container-fluid p-4">

          <div className="mb-4">
            <h2 className="fw-bold">
              Retail Sales Forecasting
            </h2>

            <p className="text-muted">
              AI Powered Business Dashboard
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h6 className="text-muted">Products</h6>
                  <h2 className="fw-bold text-primary">
                    {stats.total_products}
                  </h2>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h6 className="text-muted">Customers</h6>
                  <h2 className="fw-bold text-success">
                    {stats.total_customers}
                  </h2>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h6 className="text-muted">Stores</h6>
                  <h2 className="fw-bold text-warning">
                    {stats.total_stores}
                  </h2>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h6 className="text-muted">Sales</h6>
                  <h2 className="fw-bold text-danger">
                    {stats.total_sales}
                  </h2>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h6 className="text-muted">Revenue</h6>
                  <h2 className="fw-bold text-success">
                    ₹{stats.total_revenue.toLocaleString()}
                  </h2>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h6 className="text-muted">Profit</h6>
                  <h2 className="fw-bold text-info">
                    ₹{stats.total_profit.toLocaleString()}
                  </h2>
                </div>
              </div>
            </div>

          </div>

          <div className="row mt-4">

            <div className="col-lg-8">

              <div className="card shadow-sm">

                <div className="card-body">

                  <h4 className="mb-4">
                    Revenue vs Profit
                  </h4>

                  <ResponsiveContainer width="100%" height={350}>

                    <LineChart data={revenueData}>

                      <CartesianGrid strokeDasharray="3 3" />

                      <XAxis dataKey="name" />

                      <YAxis />

                      <Tooltip />

                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="#3b82f6"
                        strokeWidth={3}
                      />

                    </LineChart>

                  </ResponsiveContainer>

                </div>

              </div>

            </div>

            <div className="col-lg-4">

              <div className="card shadow-sm">

                <div className="card-body">

                  <h4 className="mb-4">
                    Distribution
                  </h4>

                  <ResponsiveContainer width="100%" height={350}>

                    <PieChart>

                      <Pie
                        data={categoryData}
                        dataKey="value"
                        outerRadius={110}
                        label
                      >

                        {categoryData.map((entry, index) => (
                          <Cell
                            key={index}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}

                      </Pie>

                      <Tooltip />

                    </PieChart>

                  </ResponsiveContainer>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}