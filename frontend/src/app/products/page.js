"use client";

import { useEffect, useState } from "react";
import API from "../../services/api";

import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import ProductTable from "../../components/ProductTable";

export default function Products() {

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        loadProducts();

    }, []);

    const loadProducts = async () => {

        try {

            const res = await API.get("/products");

            setProducts(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    const filtered = products.filter((item) =>
        item.product_name
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (

        <div className="d-flex">

            <Sidebar />

            <div className="flex-grow-1">

                <Navbar />

                <div className="container-fluid p-4">

                    <div className="d-flex justify-content-between align-items-center mb-4">

                        <h2>📦 Products</h2>

                        <input
                            className="form-control"
                            style={{ width: "300px" }}
                            placeholder="Search Product..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                    </div>

                    <ProductTable products={filtered} />

                </div>

            </div>

        </div>

    );

}