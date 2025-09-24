import axios from "axios";

const DB_URL = axios.create({
  baseURL: "http://localhost:3001",
});

export default DB_URL;
