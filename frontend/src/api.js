import axios from 'axios';
const API = axios.create({ baseURL: 'http://localhost:5000/api' });
API.interceptors.request.use(config => {
  const t = localStorage.getItem('tt_token');
  if (t) config.headers.Authorization = `Bearer ${t}`;
  return config;
});
export default API;
