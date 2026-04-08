import { useState } from 'react';

function App() {

  const [employee, setEmployee] = useState({
    empname: "",
    emprole: "",
    empsalary: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(employee);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <center>
          <h2>Welcome To My Add Employee</h2>

          <h3>
            Enter Empname:
            <input type="text" name="empname" onChange={handleChange} />
          </h3>

          <h3>
            Enter Emprole:
            <input type="text" name="emprole" onChange={handleChange} />
          </h3>

          <h3>
            Enter Empsalary:
            <input type="text" name="empsalary" onChange={handleChange} />
          </h3>

          <button type="submit">Add Employee</button>
        </center>
      </form>
    </>
  );
}

export default App;