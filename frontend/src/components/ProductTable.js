"use client";

export default function ProductTable({ products }) {

    return (

        <div className="card shadow border-0">

            <div className="table-responsive">

                <table className="table table-hover align-middle">

                    <thead className="table-dark">

                        <tr>

                            <th>ID</th>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Cost Price</th>
                            <th>Stock</th>
                            <th>Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            products.map((item) => (

                                <tr key={item.product_id}>

                                    <td>{item.product_id}</td>

                                    <td>

                                        <strong>{item.product_name}</strong>

                                    </td>

                                    <td>

                                        <span className="badge bg-primary">

                                            {item.category_name}

                                        </span>

                                    </td>

                                    <td>

                                        ₹{Number(item.price).toLocaleString()}

                                    </td>

                                    <td>

                                        ₹{Number(item.cost_price).toLocaleString()}

                                    </td>

                                    <td>

                                        <span className="badge bg-secondary">

                                            {item.stock}

                                        </span>

                                    </td>

                                    <td>

                                        {

                                            item.stock >= 100 ?

                                                <span className="badge bg-success">

                                                    In Stock

                                                </span>

                                                :

                                                item.stock >= 30 ?

                                                    <span className="badge bg-warning text-dark">

                                                        Limited

                                                    </span>

                                                    :

                                                    <span className="badge bg-danger">

                                                        Low Stock

                                                    </span>

                                        }

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}