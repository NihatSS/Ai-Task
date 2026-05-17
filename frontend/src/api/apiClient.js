import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 45000
});

export const analyzeText = async (text) => {
  console.log("Sending text to backend /api/analyze");
  const { data } = await apiClient.post("/analyze", { text });
  console.log("Backend analysis response:", data);
  return data;
};

export const testBackend = async () => {
  const { data } = await apiClient.get("/test");
  return data;
};

export const getHistory = async () => {
  const { data } = await apiClient.get("/history");
  return data;
};

export const getHistoryItem = async (id) => {
  const { data } = await apiClient.get(`/history/${id}`);
  return data;
};

export default apiClient;
