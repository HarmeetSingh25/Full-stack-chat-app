import api from "../../../services/axios"

export const  getChats = async()=>{
    const res = await api.get("/chat/getchat")
    return res.data
}   