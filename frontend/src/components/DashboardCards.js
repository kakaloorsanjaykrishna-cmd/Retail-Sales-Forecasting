"use client";

import {
    FaBoxOpen,
    FaUsers,
    FaStore,
    FaShoppingCart,
    FaMoneyBillWave,
    FaChartLine
} from "react-icons/fa";

import StatCard from "./StatCard";

export default function DashboardCards({ data }) {

    return (

        <div className="row g-4">

            <div className="col-lg-4">
                <StatCard
                    title="Products"
                    value={data.total_products}
                    color="#2563EB"
                    icon={<FaBoxOpen />}
                />
            </div>

            <div className="col-lg-4">
                <StatCard
                    title="Customers"
                    value={data.total_customers}
                    color="#10B981"
                    icon={<FaUsers />}
                />
            </div>

            <div className="col-lg-4">
                <StatCard
                    title="Stores"
                    value={data.total_stores}
                    color="#F59E0B"
                    icon={<FaStore />}
                />
            </div>

            <div className="col-lg-4">
                <StatCard
                    title="Sales"
                    value={data.total_sales}
                    color="#EF4444"
                    icon={<FaShoppingCart />}
                />
            </div>

            <div className="col-lg-4">
                <StatCard
                    title="Revenue"
                    value={`₹${data.total_revenue}`}
                    color="#8B5CF6"
                    icon={<FaMoneyBillWave />}
                />
            </div>

            <div className="col-lg-4">
                <StatCard
                    title="Profit"
                    value={`₹${data.total_profit}`}
                    color="#06B6D4"
                    icon={<FaChartLine />}
                />
            </div>

        </div>

    );
}