export default function ReportCards() {

    const reports = [

        {
            title:"Revenue",
            value:"₹113,700"
        },

        {
            title:"Profit",
            value:"₹22,700"
        },

        {
            title:"Sales",
            value:"5"
        },

        {
            title:"Products",
            value:"10"
        }

    ];

    return(

        <div className="row g-4">

            {

                reports.map((report,index)=>(

                    <div
                        className="col-md-3"
                        key={index}
                    >

                        <div className="card shadow border-0">

                            <div className="card-body">

                                <h6>{report.title}</h6>

                                <h3>{report.value}</h3>

                            </div>

                        </div>

                    </div>

                ))

            }

        </div>

    )

}