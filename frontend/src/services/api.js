import axios from "axios";

const api = axios.create({
  baseURL: "https://ai-crm-hcp-p0mw.onrender.com",
});

export default api;