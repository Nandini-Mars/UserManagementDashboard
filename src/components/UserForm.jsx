import React, { useState, useEffect } from "react";

export default function UserForm({ onSave, onCancel, editingUser }) {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingUser) setValues(editingUser);
  }, [editingUser]);

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value });
  }

  function validate() {
    const errs = {};
    if (!values.firstName) errs.firstName = "First name required";
    if (!values.lastName) errs.lastName = "Last name required";
    if (!values.email) errs.email = "Email required";
    else if (!/^\S+@\S+\.\S+$/.test(values.email)) errs.email = "Invalid email";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    onSave(values);
  }

  return (
    <div className="modal">
      <form className="form" onSubmit={handleSubmit}>
        <h2>{editingUser ? "Edit User" : "Add User"}</h2>

        <label>
          First Name
          <input
            name="firstName"
            value={values.firstName}
            onChange={handleChange}
          />
          {errors.firstName && (
            <span className="error">{errors.firstName}</span>
          )}
        </label>
        <label>
          Last Name
          <input
            name="lastName"
            value={values.lastName}
            onChange={handleChange}
          />
          {errors.lastName && <span className="error">{errors.lastName}</span>}
        </label>
        <label>
          Email
          <input name="email" value={values.email} onChange={handleChange} />
          {errors.email && <span className="error">{errors.email}</span>}
        </label>
        <label>
          Department
          <input
            name="department"
            value={values.department}
            onChange={handleChange}
          />
        </label>

        <div className="actions">
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit">Save</button>
        </div>
      </form>
    </div>
  );
}
