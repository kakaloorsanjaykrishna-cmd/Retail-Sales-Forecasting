"use client";

export default function CustomerTable({customers}){

return(

<div className="card shadow border-0">

<div className="table-responsive">

<table className="table table-hover">

<thead className="table-dark">

<tr>

<th>ID</th>

<th>Name</th>

<th>Email</th>

<th>Phone</th>

<th>City</th>

<th>State</th>

<th>Status</th>

</tr>

</thead>

<tbody>

{

customers.map(customer=>(

<tr key={customer.customer_id}>

<td>{customer.customer_id}</td>

<td>

{customer.first_name} {customer.last_name}

</td>

<td>{customer.email}</td>

<td>{customer.phone}</td>

<td>{customer.city}</td>

<td>{customer.state}</td>

<td>

<span className="badge bg-success">

Active

</span>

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