import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:5173";

export const getTasks = () => axios.get(`${API}/tasks`);
export const createTask = (title) => axios.post(`${API}/tasks`, { title });
export const updateTask = (id, completed) =>
  axios.put(`${API}/tasks/${id}`, { completed });
export const deleteTask = (id) => axios.delete(`${API}/tasks/${id}`);
