import React from "react";

export default function StatCard({
  title,
  value,
  icon,
  color
}) {
  return (
    <div
      className="card border-0 shadow-sm h-100"
      style={{
        borderRadius: "16px",
        overflow: "hidden"
      }}
    >
      <div
        style={{
          height: "6px",
          background: color
        }}
      ></div>

      <div className="card-body">

        <div className="d-flex justify-content-between align-items-center">

          <div>
            <small className="text-muted">{title}</small>

            <h3 className="fw-bold mt-2">
              {value}
            </h3>
          </div>

          <div
            style={{
              fontSize: "38px",
              color: color
            }}
          >
            {icon}
          </div>

        </div>

      </div>

    </div>
  );
}