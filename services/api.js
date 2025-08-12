import axios from 'axios';
const BACKEND_URL = 'mongodb://10.212.17.1/healthcare'; // e.g. http://192.168.1.12:5000

const api = axios.create({
  baseURL: `${BACKEND_URL}/api`
});

export default api;
