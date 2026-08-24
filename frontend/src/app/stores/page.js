"use client";

import { useEffect, useState } from "react";
import API from "../../services/api";

import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function Stores() {

    const [stores, setStores] = useState([]);

    useEffect(() => {
        loadStores();
    }, []);

    async function loadStores() {

        try {

            const res = await API.get("/stores");

            setStores(res.data);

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

                    <h2 className="mb-4">
                        🏪 Stores
                    </h2>

                    <div className="row">

                        {stores.map((store) => (

                            <div
                                className="col-lg-6 col-xl-4 mb-4"
                                key={store.store_id}
                            >

                                <div className="card shadow">

                                    <div className="card-body">

                                        <h4>{store.store_name}</h4>

                                        <hr/>

                                        <p>

                                            <strong>City:</strong> {store.city}

                                        </p>

                                        <p>

                                            <strong>State:</strong> {store.state}

                                        </p>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </div>

    );

}