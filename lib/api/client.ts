import axios from "axios";
import { HOST_URL } from "../constants";

export const api = axios.create({
  baseURL: HOST_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
