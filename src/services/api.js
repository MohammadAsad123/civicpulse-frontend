import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
  headers: {
    Authorization: "Bearer test-user"
  }
});

export const getComplaint = (id) =>
  api.get(`/complaints/${id}`);

export const getComplaints = (limit = 10, offset = 0) =>
  api.get(`/complaints?limit=${limit}&offset=${offset}`);

export default api;