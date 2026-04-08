import React, { useEffect, useState } from "react";
import { getEmployees, addEmployee, updateEmployee, deleteEmployee } from "./service";
import EmployeeForm from "./components/EmpoyeeForm";
import EmployeeList from "./components/EmployeeList";

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [editingEmp, setEditingEmp] = useState(null);

  const fetchEmployees = async () => {
    const res = await getEmployees();
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

const handleAddOrUpdate = async (emp) => {
  if (emp.id) {
    await updateEmployee(emp.id, emp);
  } else {
    // create fresh object WITHOUT id
    const newEmp = {
      name: emp.name,
      role: emp.role,
      salary: Number(emp.salary)
    };

    console.log("Sending to API:", newEmp); // debug

    await addEmployee(newEmp);
    console.log(newEmp)
  }

  setEditingEmp(null);
  fetchEmployees();
};
   const handleEdit = (emp) => {
    setEditingEmp(emp);
  };

  const handleDelete = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this employee?");
  if (!confirmDelete) return;

  await deleteEmployee(id);
  fetchEmployees();
};

  return (
    <div>
      <center><h1>Employee CRUD</h1>
      
      <EmployeeList employees={employees} onEdit={handleEdit} onDelete={handleDelete} />

      <EmployeeForm onSubmit={handleAddOrUpdate} editingEmp={editingEmp} />
      
      </center>
    </div>
  );
}