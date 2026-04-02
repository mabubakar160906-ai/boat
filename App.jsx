import React from "react";
import StudentCard from "./StudentCard";

function App() {
  return (
    <div className="container py-5">
      <h1 className="text-center text-success fw-bold mb-5">
        Student ID Cards
      </h1>

      <div className="row g-4">
        <div className="col-md-4">
          <StudentCard name="Ali" course="React" roll="101" />
        </div>

        <div className="col-md-4">
          <StudentCard name="Sara" course="jQuery" roll="102" />
        </div>

        <div className="col-md-4">
          <StudentCard name="Ahmed" course="Bootstrap" roll="103" />
        </div>
      </div>
    </div>
  );
}

export default App;