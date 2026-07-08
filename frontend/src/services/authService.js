// src/services/authService.js

import api from "./api";

// Register Employee
export const registerUser = async (userData) => {
  return await api.post("/register", userData);
};

// Login Employee
export const loginUser = async (credentials) => {
  return await api.post("/login", credentials);
};

// Get Logged-in Employee
export const getCurrentEmployee = async () => {
  return await api.get("/employees/me");
};

// Get All Employees
export const getEmployees = async () => {
  return await api.get("/employees");
};

// Update Employee
export const updateEmployee = async (empId, data) => {
  return await api.put(`/employees/${empId}`, data);
};

// Delete Employee
export const deleteEmployee = async (empId) => {
  return await api.delete(`/employees/${empId}`);
};