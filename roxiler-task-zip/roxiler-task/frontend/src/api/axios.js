// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:5500", // your backend URL
// });

// // Automatically attach token if exists
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export default api;

// 
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5500/api", // Ensure this matches your backend URL
});

// Automatically attach token if exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;