import React from "react";

export default function EmployeeList({ employees, onEdit, onDelete }) {
  return (
    <table>
      <thead>
        <tr>
          <th className="border p-2">ID</th>
          <th className="border p-2">Name</th>
          <th className="border p-2">Role</th>
          <th className="border p-2">Salary</th>
          <th className="border p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((emp) => (
          <tr key={emp.id}>
            <td className="border p-2">{emp.id}</td>
            <td className="border p-2">{emp.name}</td>
            <td className="border p-2">{emp.role}</td>
            <td className="border p-2">₹{emp.salary}</td>
            <td className="border p-2 space-x-2">
              <button
                onClick={() => onEdit(emp)}
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(emp.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}