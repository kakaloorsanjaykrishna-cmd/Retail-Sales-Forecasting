import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/globals.css";

export const metadata = {
  title: "Retail Sales Forecasting",
  description: "AI Powered Retail Sales Forecasting",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}