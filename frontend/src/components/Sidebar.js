"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  FaChartPie,
  FaBoxOpen,
  FaShoppingCart,
  FaUsers,
  FaStore,
  FaRobot,
  FaChartLine,
  FaFileAlt,
  FaInfoCircle,
  FaCog,
  FaSignOutAlt
} from "react-icons/fa";

export default function Sidebar() {

  const pathname = usePathname();

  const menuItems = [
    {
      title: "Dashboard",
      icon: <FaChartPie />,
      path: "/dashboard",
    },
    {
      title: "Products",
      icon: <FaBoxOpen />,
      path: "/products",
    },
    {
      title: "Sales",
      icon: <FaShoppingCart />,
      path: "/sales",
    },
    {
      title: "Customers",
      icon: <FaUsers />,
      path: "/customers",
    },
    {
      title: "Stores",
      icon: <FaStore />,
      path: "/stores",
    },
    {
      title: "AI Forecast",
      icon: <FaRobot />,
      path: "/forecast",
    },
    {
      title: "Analytics",
      icon: <FaChartLine />,
      path: "/analytics",
    },
    {
      title: "Reports",
      icon: <FaFileAlt />,
      path: "/reports",
    },
    {
      title: "About",
      icon: <FaInfoCircle />,
      path: "/about",
    },
    {
      title: "Settings",
      icon: <FaCog />,
      path: "/settings",
    },
  ];

  return (
    <aside
      className="d-flex flex-column justify-content-between"
      style={{
        width: "260px",
        minHeight: "100vh",
        background: "#0F172A",
        color: "#fff",
      }}
    >
      <div>

        {/* Logo */}

        <div
          className="text-center py-4 border-bottom"
          style={{ borderColor: "#1E293B" }}
        >
          <h3 className="fw-bold text-info mb-1">
            🛍 Retail AI
          </h3>

          <small className="text-secondary">
            Sales Forecasting System
          </small>
        </div>

        {/* Navigation */}

        <div className="p-3">

          {menuItems.map((item) => {

            const active = pathname === item.path;

            return (

              <Link
                key={item.path}
                href={item.path}
                className="d-flex align-items-center text-decoration-none mb-2"
                style={{
                  padding: "12px 16px",
                  borderRadius: "12px",
                  background: active ? "#2563EB" : "transparent",
                  color: active ? "#fff" : "#CBD5E1",
                  transition: "0.3s",
                  fontWeight: active ? "600" : "500",
                }}
              >

                <span
                  style={{
                    fontSize: "18px",
                    width: "25px",
                  }}
                >
                  {item.icon}
                </span>

                <span className="ms-2">
                  {item.title}
                </span>

              </Link>

            );

          })}

        </div>

      </div>

      {/* Footer */}

      <div
        className="p-3 border-top"
        style={{ borderColor: "#1E293B" }}
      >

        <button
          className="btn btn-outline-light w-100 mb-3"
        >
          <FaSignOutAlt className="me-2" />
          Logout
        </button>

        <div className="text-center">

          <small className="text-secondary">

            Version 1.0

          </small>

          <br />

          <small className="text-secondary">

            © 2026 Retail AI

          </small>

        </div>

      </div>

    </aside>
  );

}