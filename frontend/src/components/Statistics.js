"use client";

import { useEffect, useState } from "react";
import API from "../services/api";

import {
  FaMoneyBillWave,
  FaChartLine,
  FaUsers,
  FaBoxOpen,
  FaStore,
  FaRobot
} from "react-icons/fa";

export default function Statistics() {

    const [dashboard, setDashboard] = useState({
        total_revenue: 0,
        total_profit: 0,
        total_customers: 0,
        total_products: 0,
        total_stores: 0,
        total_sales: 0
    });

    useEffect(() => {

        loadDashboard();

    }, []);

    async function loadDashboard() {

        try {

            const res = await API.get("/dashboard");

            setDashboard(res.data);

        }

        catch(err){

            console.log(err);

        }

    }

    const cards = [

        {
            title:"Revenue",
            value:`₹${Number(dashboard.total_revenue).toLocaleString()}`,
            icon:<FaMoneyBillWave size={40}/>,
            color:"success"
        },

        {
            title:"Profit",
            value:`₹${Number(dashboard.total_profit).toLocaleString()}`,
            icon:<FaChartLine size={40}/>,
            color:"primary"
        },

        {
            title:"Customers",
            value:dashboard.total_customers,
            icon:<FaUsers size={40}/>,
            color:"info"
        },

        {
            title:"Products",
            value:dashboard.total_products,
            icon:<FaBoxOpen size={40}/>,
            color:"warning"
        },

        {
            title:"Stores",
            value:dashboard.total_stores,
            icon:<FaStore size={40}/>,
            color:"danger"
        },

        {
            title:"AI Accuracy",
            value:"98%",
            icon:<FaRobot size={40}/>,
            color:"secondary"
        }

    ];

    return(

<section
id="statistics"
className="py-5 bg-white"
>

<div className="container">

<div className="text-center mb-5">

<h2 className="fw-bold">

Live Business Statistics

</h2>

<p className="text-muted">

Real-time business metrics from your Retail AI system

</p>

</div>

<div className="row g-4">

{

cards.map((card,index)=>(

<div
className="col-lg-4 col-md-6"
key={index}
>

<div className="card border-0 shadow stat-card h-100">

<div className="card-body text-center p-4">

<div
className={`text-${card.color} mb-3`}
>

{card.icon}

</div>

<h3 className="fw-bold">

{card.value}

</h3>

<p className="text-muted mb-0">

{card.title}

</p>

</div>

</div>

</div>

))

}

</div>

</div>

</section>

)

}