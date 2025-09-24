import React from "react";

export default function FilterModal({ filters, setFilters, onClose }) {
  function handleChange(e) {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  }

  return (
    <div className="modal">
      <div className="form">
        <h2>Filters</h2>

        <label>
          First Name
          <input
            name="firstName"
            value={filters.firstName}
            onChange={handleChange}
          />
        </label>
        <label>
          Last Name
          <input
            name="lastName"
            value={filters.lastName}
            onChange={handleChange}
          />
        </label>
        <label>
          Email
          <input name="email" value={filters.email} onChange={handleChange} />
        </label>
        <label>
          Department
          <input
            name="department"
            value={filters.department}
            onChange={handleChange}
          />
        </label>

        <div className="actions">
          <button
            onClick={() =>
              setFilters({
                firstName: "",
                lastName: "",
                email: "",
                department: "",
              })
            }
          >
            Clear
          </button>
          <button onClick={onClose}>Apply</button>
        </div>
      </div>
    </div>
  );
}
