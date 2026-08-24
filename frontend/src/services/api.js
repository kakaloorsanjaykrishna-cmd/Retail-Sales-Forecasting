import axios from "axios";

const API = axios.create({
  baseURL: "https://retail-sales-forecasting-1-7jir.onrender.com",
});

export default API;