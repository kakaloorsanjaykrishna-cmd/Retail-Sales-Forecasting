"use client";

export default function CustomerCards({customers}){

return(

<div className="row g-4">

<div className="col-md-4">

<div className="card shadow border-0">

<div className="card-body">

<h6>Total Customers</h6>

<h2>{customers.length}</h2>

</div>

</div>

</div>

<div className="col-md-4">

<div className="card shadow border-0">

<div className="card-body">

<h6>Active Customers</h6>

<h2>{customers.length}</h2>

</div>

</div>

</div>

<div className="col-md-4">

<div className="card shadow border-0">

<div className="card-body">

<h6>Premium Customers</h6>

<h2>

{Math.floor(customers.length*0.25)}

</h2>

</div>

</div>

</div>

</div>

)

}