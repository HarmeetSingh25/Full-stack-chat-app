import API from "../../../services/axios.js";

export const registerAPI= (data)=>{
    console.log(data);
    
   return API.post("/auth/register",data)
}
export const loginAPI = (data)=>{
return API.post("/auth/login",data)
}

export const getmeAPI = ()=>{
    return API.get("/auth/me")
}