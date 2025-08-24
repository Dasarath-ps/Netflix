import { baseUrl } from "./constants/constant";
import axios from "axios";
const instance = axios.create({
  baseURL: baseUrl
});

export default instance;