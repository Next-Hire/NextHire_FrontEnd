import axios from "axios";
import secureLocalStorage from "react-secure-storage"

const apiLocal = process.env.NEXT_PUBLIC_HOST_API || "http://localhost:5052/api/v1"
export const token_key = "Token"
export const api = axios.create({
    baseURL: apiLocal,
    timeout: 10000
})

console.log(apiLocal)
api.interceptors.request.use((config) => {
    const token = secureLocalStorage.getItem("Token");

    if (token) {
        config.headers.Authorization = "Bearer " + token;
    }

    return config
}) 

