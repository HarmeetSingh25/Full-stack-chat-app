import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { registerAPI, loginAPI, getmeAPI } from "./services/auth.api";


export const registerUser = createAsyncThunk(
    "auth/register", async (data) => {
        const res = await registerAPI(data)
        return res.data
    }
)
export const loginUser = createAsyncThunk(
    "auth/login", async (data) => {
        const res = await loginAPI(data)
        return res.data
    }
)

export const getMe = createAsyncThunk("/auth/me", async (data) => {
    const res = await getmeAPI(data)
    return res.data
})

const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,
        loading: null,
        error: null,

    }, reducers: {},
    extraReducers: (builder) => {
        builder.addCase(registerUser.pending, (state) => {
            state.loading = true
        })
        builder.addCase(registerUser.fulfilled, (state, action) => {
            state.loading = false
            state.user = action.payload
        })
        builder.addCase(registerUser.rejected, (state, action) => {
            state.loading = false
            state.error = action.error.message
        })

        builder.addCase(loginUser.pending, (state) => {
            state.loading = true
        })
        builder.addCase(loginUser.fulfilled, (state, action) => {
            state.loading = false
            state.user = action.payload.user
        })
        builder.addCase(loginUser.rejected, (state, action) => {
            state.loading = false
            state.error = action.error.message
        })

        builder.addCase(getMe.pending, (state) => {
            state.loading = false
        })
        builder.addCase(getMe.fulfilled, (state, action) => {

            
            state.user = action.payload
            console.log(state.user);
            
        })
        builder.addCase(getMe.rejected, (state, action) => {
            state.error = action.error.message
        })
    }

})
export default authSlice.reducer