export default function Navbar() {
  return (
    <nav
      className="d-flex justify-content-between align-items-center bg-white shadow-sm px-4"
      style={{ height: "70px" }}
    >
      <div>
        <h3 className="m-0">Retail Sales Forecasting</h3>
        <small className="text-muted">
          AI Powered Business Dashboard
        </small>
      </div>

      <div>
        <span className="badge bg-success">
          Backend Connected
        </span>
      </div>
    </nav>
  );
}