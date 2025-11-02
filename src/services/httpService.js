import axios from "axios";

const httpService = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com/",
  timeout: 1000,
});

export default httpService;
