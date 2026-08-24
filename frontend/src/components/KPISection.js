"use client";

import {
FaMoneyBillWave,
FaChartLine,
FaBoxes,
FaShoppingCart
} from "react-icons/fa";

export default function KPISection(){

return(

<div className="row g-4">

<div className="col-md-3">

<div className="card shadow border-0">

<div className="card-body text-center">

<FaMoneyBillWave
size={35}
className="text-success mb-3"
/>

<h6>Total Revenue</h6>

<h3>₹113,700</h3>

</div>

</div>

</div>

<div className="col-md-3">

<div className="card shadow border-0">

<div className="card-body text-center">

<FaChartLine
size={35}
className="text-primary mb-3"
/>

<h6>Total Profit</h6>

<h3>₹22,700</h3>

</div>

</div>

</div>

<div className="col-md-3">

<div className="card shadow border-0">

<div className="card-body text-center">

<FaShoppingCart
size={35}
className="text-danger mb-3"
/>

<h6>Total Sales</h6>

<h3>5</h3>

</div>

</div>

</div>

<div className="col-md-3">

<div className="card shadow border-0">

<div className="card-body text-center">

<FaBoxes
size={35}
className="text-warning mb-3"
/>

<h6>Total Products</h6>

<h3>10</h3>

</div>

</div>

</div>

</div>

)

}