import axios from "axios";

const http = axios.create({
  baseURL : "http://localhost:3001/api"
})

http.interceptors.request.use(config => {
  return config;
})

http.interceptors.response.use(response => {
  return response;
})

export default http;
