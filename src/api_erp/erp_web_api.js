// Crea una instancia de Axios con la configuración base
import axios from "axios";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_URL_API_REST_EERPWEBV,
  headers: {
    "Content-Type": "application/json",
  },
});
console.log("baseURL: ", process.env.VUE_APP_URL_API_REST_EERPWEBV);
console.log("apiClient: ", apiClient);
