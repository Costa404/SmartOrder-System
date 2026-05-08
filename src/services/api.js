import axios from "axios";

const api = axios.create({
  baseURL: "/api", // já não aponta direto para :3000
  timeout: 5000,
  headers: { "Content-Type": "application/json" },
});
export default api;
