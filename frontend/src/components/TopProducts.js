"use client";

export default function TopProducts(){

const data=[
{
product:"Laptop",
sales:65000
},
{
product:"Shoes",
sales:3000
},
{
product:"Mixer",
sales:4500
},
{
product:"Football",
sales:1200
}
];

return(

<div className="card shadow border-0">

<div className="card-body">

<h4 className="mb-4">

🏆 Top Selling Products

</h4>

<table className="table">

<thead>

<tr>

<th>Product</th>

<th>Revenue</th>

</tr>

</thead>

<tbody>

{

data.map((item,index)=>(

<tr key={index}>

<td>{item.product}</td>

<td>

₹{item.sales.toLocaleString()}

</td>

</tr>

))

}

</tbody>

</table>

</div>

</div>

)

}