import axios from "axios";
import secureLocalStorage from "react-secure-storage"

const apiLocal = "https://localhost:7232/api/v1" //|| process.env.NEXT_PUBLIC_HOST_API  
export const token_key = "Token"
export const api = axios.create({
    baseURL: apiLocal,
    timeout: 10000
})

console.log(apiLocal)

api.interceptors.request.use(async (config) => {

    //duas opcoes.
    //segurança mas nao segura token apos refresh
    const token = secureLocalStorage.getItem("Token")
    if(token)
        config.headers.Authorization = `Bearer ${token}`

    //zero segurança mas segura token pos refresh
    if(typeof window !== "undefined")
        {
            const teste = window.localStorage.getItem("Token")
                if(teste)
                    config.headers.Authorization = `Bearer ${token}`
                
        }
    return config
})

