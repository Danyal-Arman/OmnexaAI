import axios from "axios";

const api = axios.create({
    baseURL: (import.meta as ImportMeta & { readonly env: { readonly VITE_SERVER_URL: string } }).env.VITE_SERVER_URL,
    withCredentials: true,
});

export default api;