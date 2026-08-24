"use client";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer
} from "recharts";

const COLORS = [
    "#2563EB",
    "#10B981",
    "#F59E0B",
    "#EF4444",
    "#8B5CF6",
    "#06B6D4"
];

export default function CategoryPieChart({ data }) {

    return (

        <div className="card shadow-sm border-0 p-3">

            <h5>
                Categories
            </h5>

            <ResponsiveContainer width="100%" height={300}>

                <PieChart>

                    <Pie

                        data={data}

                        dataKey="total_products"

                        nameKey="category_name"

                        outerRadius={100}

                    >

                        {

                            data.map((entry,index)=>

                                <Cell
                                    key={index}
                                    fill={COLORS[index%COLORS.length]}
                                />

                            )

                        }

                    </Pie>

                    <Tooltip/>

                </PieChart>

            </ResponsiveContainer>

        </div>

    );

}