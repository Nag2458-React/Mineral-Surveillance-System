import React, { useEffect, useState } from "react";
import axios from "axios";

const bgColors = [
  "#ffcccc",
  "#ccffcc",
  "#cce5ff",
  "#fff0b3",
  "#e5ccff",
  "#ffd1dc",
  "#d1ffd6",
  "#d1e0ff",
  "#ffedcc",
  "#f5ccff",
];

const VehicleTracking = () => {
  const [users, setUsers] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedUniversity, setSelectedUniversity] = useState("");
  const [selectedGender, setSelectedGender] = useState("");
  const [submittedData, setSubmittedData] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/users")
      .then((res) => setUsers(res.data.users))
      .catch((err) => console.log(err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    // Validation: if any field empty, do nothing
    if (!selectedCountry || !selectedUniversity || !selectedGender) {
      setSubmittedData([]);
      return;
    }

    const result = users.filter(
      (u) =>
        u.address.country === selectedCountry &&
        u.university === selectedUniversity &&
        u.gender === selectedGender
    );

    setSubmittedData(result);
  };

  return (
    <div>
      <h5>Vehicle Tracking</h5>

      <div className="select-box">
        <form onSubmit={handleSubmit}>
          <div className="row">
            {/* Country */}
            <div className="col-md-3">
              <label> Country</label>
              <select
                className="form-control form-select"
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
              >
                <option value="">Select Country</option>
                {[...new Set(users.map((u) => u.address.country))].map(
                  (c, i) => (
                    <option key={i}>{c}</option>
                  )
                )}
              </select>
            </div>

            {/* University */}
            <div className="col-md-3">
              <label> University</label>
              <select
                className="form-control form-select"
                value={selectedUniversity}
                onChange={(e) => setSelectedUniversity(e.target.value)}
              >
                <option value="">Select University</option>
                {[...new Set(users.map((u) => u.university))].map((c, i) => (
                  <option key={i}>{c}</option>
                ))}
              </select>
            </div>

            {/* Gender */}
            <div className="col-md-3">
              <label>Gender</label>
              <select
                className="form-control form-select"
                value={selectedGender}
                onChange={(e) => setSelectedGender(e.target.value)}
              >
                <option value="">Select Gender</option>
                <option>male</option>
                <option>female</option>
              </select>
            </div>

            {/* Submit Button */}
            <div className="col-md-3 d-flex align-items-end">
              <button
                className="btn w-100"
                style={{
                  background: "rgb(172 0 0)",
                  border: "0",
                  color: "#fff",
                }}
              >
                Submit
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Show “No Data Available” only after submit */}
      {submitted &&
        submittedData.length === 0 &&
        selectedCountry &&
        selectedUniversity &&
        selectedGender && (
          <p style={{ color: "red", marginTop: "15px" }}>No Data Available</p>
        )}

      {/* Validation alert when fields not selected */}
      {submitted &&
        (!selectedCountry || !selectedUniversity || !selectedGender) && (
          <p style={{ color: "red", marginTop: "15px" }}>
            Please select all fields before submitting.
          </p>
        )}

      <div className="row mt-3">
        {submitted && (
          <span className="t-count">
            Total Results: <b>{submittedData.length}</b>
          </span>
        )}
        {submittedData.map((u, index) => (
          <div className="col-md-4" key={u.id}>
            <div
              style={{
                backgroundColor: bgColors[index % bgColors.length],
                padding: "15px",
                borderRadius: "10px",
                marginBottom: "15px",
              }}
            >
              <h4>
                {u.firstName} {u.lastName}
              </h4>

              <p>
                <b>Country:</b> {u.address.country}
              </p>
              <p>
                <b>University:</b> {u.university}
              </p>
              <p>
                <b>Gender:</b> {u.gender}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VehicleTracking;
