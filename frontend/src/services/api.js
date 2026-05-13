import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

// GET
export const getCustomers = () => API.get("/customers/all");

// POST
export const addCustomer = (data) =>
  API.post("/customers/add", data);

export const updateCustomer = (id, data) =>
  API.put(`/customers/${id}`, data);

// DELETE
export const deleteCustomer = (id) =>
  API.delete(`/customers/${id}`);

export default API;