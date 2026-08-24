"use client";

import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import API from "../../services/api";

export default function SalesPage() {

    const [sales, setSales] = useState([]);

    useEffect(() => {

        loadSales();

    }, []);

    async function loadSales() {

        try {

            const res = await API.get("/sales");

            setSales(res.data);

        }

        catch (err) {

            console.log(err);

        }

    }

    return (

        <div className="d-flex">

            <Sidebar />

            <div className="flex-grow-1">

                <Navbar />

                <div className="container-fluid p-4">

                    <div className="d-flex justify-content-between align-items-center mb-4">

                        <div>

                            <h2 className="fw-bold">

                                💰 Sales Management

                            </h2>

                            <p className="text-muted">

                                View all retail sales transactions.

                            </p>

                        </div>

                    </div>

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <div className="table-responsive">

                                <table className="table table-hover align-middle">

                                    <thead className="table-dark">

                                        <tr>

                                            <th>#</th>

                                            <th>Product</th>

                                            <th>Unit Price</th>

                                            <th>Total Amount</th>

                                            <th>Profit</th>

                                            <th>Margin</th>

                                            <th>Date</th>

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {

                                            sales.map((sale) => {

                                                const margin =
                                                    (
                                                        Number(sale.total_profit) /
                                                        Number(sale.total_amount)
                                                    ) * 100;

                                                return (

                                                    <tr key={sale.sale_id}>

                                                        <td>

                                                            {sale.sale_id}

                                                        </td>

                                                        <td>

                                                            <span className="badge bg-primary fs-6">

                                                                {sale.product_name}

                                                            </span>

                                                        </td>

                                                        <td>

                                                            ₹{Number(sale.unit_price).toLocaleString()}

                                                        </td>

                                                        <td className="fw-bold">

                                                            ₹{Number(sale.total_amount).toLocaleString()}

                                                        </td>

                                                        <td className="text-success fw-bold">

                                                            ₹{Number(sale.total_profit).toLocaleString()}

                                                        </td>

                                                        <td>

                                                            <span className="badge bg-success">

                                                                {margin.toFixed(1)}%

                                                            </span>

                                                        </td>

                                                        <td>

                                                            {new Date(
                                                                sale.sale_date
                                                            ).toLocaleDateString()}

                                                        </td>

                                                    </tr>

                                                );

                                            })

                                        }

                                    </tbody>

                                </table>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}