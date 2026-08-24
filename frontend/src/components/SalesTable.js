"use client";

export default function SalesTable({sales}){

    return(

        <div className="card shadow border-0">

            <div className="table-responsive">

                <table className="table table-hover">

                    <thead className="table-dark">

                        <tr>

                            <th>Sale ID</th>
                            <th>Order ID</th>
                            <th>Revenue</th>
                            <th>Profit</th>
                            <th>Date</th>
                            <th>Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            sales.map(item=>(

                                <tr key={item.sale_id}>

                                    <td>#{item.sale_id}</td>

                                    <td>{item.order_id}</td>

                                    <td>

                                        ₹{Number(item.total_amount).toLocaleString()}

                                    </td>

                                    <td>

                                        ₹{Number(item.total_profit).toLocaleString()}

                                    </td>

                                    <td>

                                        {new Date(item.sale_date).toLocaleDateString()}

                                    </td>

                                    <td>

                                        <span className="badge bg-success">

                                            Completed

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