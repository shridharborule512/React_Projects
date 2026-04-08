import React, { useEffect, useState } from "react";

export default function EmployeeForm({ onSubmit, editingEmp }) {
  const [form, setForm] = useState({ name: "", role: "", salary: "" });

  useEffect(() => {
    if (editingEmp) setForm(editingEmp);
  }, [editingEmp]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  if (form.id) {
    onSubmit(form); // update case
  } else {
    const { id, ...newEmp } = form; // remove id
    onSubmit(newEmp); // send without id
  }

  setForm({ name: "", role: "", salary: "" });
};

  return (
    
    <form onSubmit={handleSubmit} >
        <h2>Add data</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} /><br></br><br></br>

      <input name="role" placeholder="Role" value={form.role} onChange={handleChange} /><br></br><br></br>

      <input type="number" name="salary" placeholder="Salary" value={form.salary} onChange={handleChange}/><br></br><br></br>
      <button >
        {editingEmp ? "Update" : "Add"}
      </button>
    </form>
  );
}