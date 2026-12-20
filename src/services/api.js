import axios from "axios";

const API = axios.create({
  baseURL: "https://your-backend-api.com/api", // غيّر الرابط عند ربط الـ Backend
  headers: { "Content-Type": "application/json" },
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const loginAPI = async (email, password) => {
  // عند جاهزية الـ Backend فعّل السطر التالي:
  // const { data } = await API.post("/auth/login", { email, password }); return data;

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === "admin@carrent.com" && password === "123456") {
        resolve({
          token: "mock-jwt-admin-token",
          user: { name: "Admin", email, role: "admin" },
        });
      } else if (email === "user@site.com" && password === "123456") {
        resolve({
          token: "mock-jwt-user-token",
          user: { name: "User", email, role: "user" },
        });
      } else {
        reject(new Error("Invalid email or password"));
      }
    }, 500);
  });
};

export const registerAPI = async (name, email, password) => {
  // عند جاهزية الـ Backend فعّل السطر التالي:
  // const { data } = await API.post("/auth/register", { name, email, password }); return data;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        token: "mock-jwt-new-user",
        user: { name, email, role: "user" },
      });
    }, 500);
  });
};

export default API;