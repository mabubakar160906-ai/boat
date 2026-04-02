import React from "react";

function StudentCard(props) {
  return (
    <div className="card shadow-lg border-0 rounded-4 h-100">
      <div className="card-body text-center">
        <h2 className="card-title text-primary fw-bold mb-3">
          Student ID Card
        </h2>

        <h4 className="fw-bold">{props.name}</h4>
        <p className="mb-2">
          <strong>Course:</strong> {props.course}
        </p>
        <p className="mb-0">
          <strong>Roll No:</strong> {props.roll}
        </p>
      </div>
    </div>
  );
}

export default StudentCard;