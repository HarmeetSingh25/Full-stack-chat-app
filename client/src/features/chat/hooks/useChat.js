import { useDispatch, useSelector } from "react-redux"
import {  getLoginuUserChat } from "../chatSlice.js"

export const useChat = ()=>{
const dispatch = useDispatch()
const chats = useSelector(store => store.chat)

const ChatLists =  (data)=>{
     dispatch(getLoginuUserChat(data))
}

return{
chats,
    ChatLists
}
}