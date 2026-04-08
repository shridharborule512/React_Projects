import React, { useEffect, useState } from "react";
import { getEmployees } from "../services/employeeService";

const ShowEmployees = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = () => {

    getEmployees()
      .then((response) => {
        setEmployees(response.data); // success
      })
      .catch((error) => {
        console.error("Error", error); // error 
      });
  };

  return (
    <div>
      <h2>Employee List </h2>
        <table border="1" >
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Salary</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.salary}</td>
              </tr>
            ))}
          </tbody>
        </table>
    </div>
  );
};

export default ShowEmployees;