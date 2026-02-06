import axios from "axios";

const erpDonescoApi = axios.create({
  baseURL: import.meta.env.VITE_URL_API_REST_ERPDONESCO,
});

export { erpDonescoApi };
