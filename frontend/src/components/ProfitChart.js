"use client";

import {
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer
} from "recharts";

const data=[

{
month:"Aug",
profit:22700
}

];

export default function ProfitChart(){

return(

<div className="card shadow border-0">

<div className="card-body">

<h4>

💹 Profit Analysis

</h4>

<ResponsiveContainer
width="100%"
height={300}
>

<BarChart
data={data}
>

<XAxis
dataKey="month"
/>

<YAxis/>

<Tooltip/>

<Bar
dataKey="profit"
fill="#16A34A"
/>

</BarChart>

</ResponsiveContainer>

</div>

</div>

)

}