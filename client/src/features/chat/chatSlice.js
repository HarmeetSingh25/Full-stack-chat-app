import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getChats } from "./services/chat.api";


export const getLoginuUserChat = createAsyncThunk("/api/chat/getchat", async (data) => {
    let res = await getChats(data)
    return res
})

const chatSlice = createSlice({
    name: "chat",
    initialState: {
        chats: [],
        loading: false,
        error: null
    }, reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getLoginuUserChat.pending, (state) => {
            state.loading = true
        })
        builder.addCase(getLoginuUserChat.fulfilled, (state, action) => {
            state.chats = action.payload
            state.loading = false
        })
        builder.addCase(getLoginuUserChat.rejected, (state, action) => {
            state.loading = false
            state.error = action.error.message
        })
    }

})
export default chatSlice.reducer