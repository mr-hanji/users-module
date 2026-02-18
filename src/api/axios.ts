import axios from "axios";

const api = axios.create({
   baseURL: "https://safepoint-tech.ir",
});

api.interceptors.request.use((config) => {
   const token = localStorage.getItem("access_token");
   if (token) {
      config.headers.Authorization = `Bearer ${token}`;
   }
   return config;
});

api.interceptors.response.use(
   (res) => res,
   (error) => {
      if (error.response?.status === 401) {
         localStorage.clear();

         if (typeof window !== "undefined") {
            window.location.href = "/login";
         }
      }

      return Promise.reject(error);
   },
);

export default api;
