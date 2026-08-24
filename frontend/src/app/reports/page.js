"use client";

import { useEffect, useState } from "react";
import API from "../../services/api";

import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import ReportCards from "../../components/ReportCards";
import ExportButtons from "../../components/ExportButtons";
import SalesReport from "../../components/SalesReport";

export default function Reports() {

    const [dashboard, setDashboard] = useState({
        total_products: 0,
        total_customers: 0,
        total_sales: 0,
        total_revenue: 0,
        total_profit: 0,
        total_stores: 0,
    });

    const [sales, setSales] = useState([]);

    useEffect(() => {
        loadReports();
    }, []);

    async function loadReports() {

        try {

            const dashboardRes = await API.get("/dashboard");
            const salesRes = await API.get("/sales");

            setDashboard(dashboardRes.data);
            setSales(salesRes.data);

        } catch (error) {

            console.error("Reports Error:", error);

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

                            📄 Reports

                        </h2>

                        <p className="text-muted">

                            Business Reports & Export Center

                        </p>

                    </div>

                    {/* Summary Cards */}

                    <ReportCards dashboard={dashboard} />

                    {/* Export Buttons */}

                    <div className="my-4">

                        <ExportButtons sales={sales} />

                    </div>

                    {/* Sales Report */}

                    <SalesReport sales={sales} />

                </div>

            </div>

        </div>

    );

}