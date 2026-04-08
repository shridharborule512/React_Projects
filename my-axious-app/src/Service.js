import axios from "axios";

const loadEmployee = "http://localhost:3001/employees";

export const getEmployees = () => {
  return axios.get(loadEmployee);   // promise
};