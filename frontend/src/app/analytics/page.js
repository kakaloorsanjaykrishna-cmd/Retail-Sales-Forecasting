"use client";

import { useEffect, useState } from "react";

import API from "../../services/api";

import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

import KPISection from "../../components/KPISection";
import RevenueChart from "../../components/RevenueChart";
import CategoryPieChart from "../../components/CategoryPieChart";
import ProfitChart from "../../components/ProfitChart";
import TopProducts from "../../components/TopProducts";
import RecentSales from "../../components/RecentSales";

export default function Analytics() {

    const [dashboard, setDashboard] = useState({
        total_products: 0,
        total_customers: 0,
        total_sales: 0,
        total_revenue: 0,
        total_profit: 0,
        total_stores: 0
    });

    const [revenueData, setRevenueData] = useState([]);
    const [categoryData, setCategoryData] = useState([]);
    const [sales, setSales] = useState([]);

    useEffect(() => {

        loadAnalytics();

    }, []);

    async function loadAnalytics() {

        try {

            const dashboardRes = await API.get("/dashboard");
            const revenueRes = await API.get("/analytics/revenue");
            const categoryRes = await API.get("/analytics/category");
            const salesRes = await API.get("/sales");

            setDashboard(dashboardRes.data);
            setRevenueData(revenueRes.data);
            setCategoryData(categoryRes.data);
            setSales(salesRes.data);

        } catch (err) {

            console.log(err);

        }

    }

    return (

        <div className="d-flex">

            <Sidebar />

            <div className="flex-grow-1">

                <Navbar />

                <div className="container-fluid p-4">

                    <div className="mb-4">

                        <h2 className="fw-bold">

                            📈 Business Analytics

                        </h2>

                        <p className="text-muted">

                            AI Powered Retail Business Insights

                        </p>

                    </div>

                    <KPISection dashboard={dashboard} />

                    <div className="row mt-4">

                        <div className="col-lg-8 mb-4">

                            <RevenueChart
                                data={revenueData}
                            />

                        </div>

                        <div className="col-lg-4 mb-4">

                            <CategoryPieChart
                                data={categoryData}
                            />

                        </div>

                    </div>

                    <div className="row">

                        <div className="col-lg-6 mb-4">

                            <ProfitChart
                                dashboard={dashboard}
                            />

                        </div>

                        <div className="col-lg-6 mb-4">

                            <TopProducts />

                        </div>

                    </div>

                    <div className="row">

                        <div className="col-12">

                            <RecentSales
                                sales={sales}
                            />

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}