"use client";

import { useEffect, useState } from "react";
import API from "../../services/api";

import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import CustomerTable from "../../components/CustomerTable";
import CustomerCards from "../../components/CustomerCards";

export default function Customers(){

const [customers,setCustomers]=useState([]);
const [search,setSearch]=useState("");

useEffect(()=>{

loadCustomers();

},[]);

async function loadCustomers(){

const res=await API.get("/customers");

setCustomers(res.data);

}

const filtered=customers.filter(c=>

`${c.first_name} ${c.last_name}`
.toLowerCase()
.includes(search.toLowerCase())

);

return(

<div className="d-flex">

<Sidebar/>

<div className="flex-grow-1">

<Navbar/>

<div className="container-fluid p-4">

<h2 className="mb-4">

👥 Customers

</h2>

<CustomerCards customers={customers}/>

<div className="my-4">

<input
className="form-control"
placeholder="Search Customer..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

</div>

<CustomerTable customers={filtered}/>

</div>

</div>

</div>

)

}