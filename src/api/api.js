import axios from "axios";

// Ajustado al prefijo /api que configuró en su backend
const api = axios.create({ baseURL: import.meta.env.VITE_URl_DESARROLLO });

export const get = (url) => api.get(url).then((res) => res.data);
export const post = (url, data) => api.post(url, data).then((res) => res.data);
export const patch = (url, data) =>
  api.patch(url, data).then((res) => res.data);
export const remove = (url) => api.delete(url).then((res) => res.data);
