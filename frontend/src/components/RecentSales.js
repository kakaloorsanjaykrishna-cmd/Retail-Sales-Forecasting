"use client";

export default function RecentSales({ sales }) {

    return (

        <div className="card border-0 shadow-sm mt-4">

            <div className="card-header">

                <h5>
                    Recent Sales
                </h5>

            </div>

            <table className="table table-hover">

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Amount</th>

                        <th>Profit</th>

                        <th>Date</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        sales.map((sale)=>(

                            <tr key={sale.sale_id}>

                                <td>{sale.sale_id}</td>

                                <td>₹{sale.total_amount}</td>

                                <td>₹{sale.total_profit}</td>

                                <td>{new Date(sale.sale_date).toLocaleDateString()}</td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}