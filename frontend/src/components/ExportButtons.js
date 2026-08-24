"use client";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export default function ExportButtons({ sales = [] }) {

  const exportPDF = () => {

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Retail Sales Report", 14, 20);

    autoTable(doc, {
      startY: 30,
      head: [["Sale ID", "Amount", "Profit", "Date"]],
      body: sales.map((item) => [
        item.sale_id,
        item.total_amount,
        item.total_profit,
        new Date(item.sale_date).toLocaleDateString(),
      ]),
    });

    doc.save("Retail_Sales_Report.pdf");
  };

  const exportExcel = () => {

    const worksheet = XLSX.utils.json_to_sheet(
      sales.map((item) => ({
        "Sale ID": item.sale_id,
        Amount: item.total_amount,
        Profit: item.total_profit,
        Date: new Date(item.sale_date).toLocaleDateString(),
      }))
    );

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Sales");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const data = new Blob([excelBuffer], {
      type:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(data, "Retail_Sales_Report.xlsx");
  };

  return (
    <div className="d-flex gap-3">

      <button
        className="btn btn-success"
        onClick={exportExcel}
      >
        📊 Export Excel
      </button>

      <button
        className="btn btn-danger"
        onClick={exportPDF}
      >
        📄 Export PDF
      </button>

      <button
        className="btn btn-primary"
        onClick={() => window.print()}
      >
        🖨 Print
      </button>

    </div>
  );
}