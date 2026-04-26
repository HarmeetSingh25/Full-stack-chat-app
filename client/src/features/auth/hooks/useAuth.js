import { useDispatch, useSelector } from "react-redux";
import { loginUser, registerUser, getMe } from "../authSlice";

export const useAuth = () => {
    const dispatch = useDispatch()
    const user = useSelector(store => store.auth.user)
    const loading = useSelector(store => store.auth.loading)

    const login = (data) => {
        dispatch(loginUser(data))
    }
    const registerr = async (data) => {
        
        dispatch(registerUser(data))
    }
    const getme = () => {



        dispatch(getMe())
    }
    return {

        login, registerr, getme,user,loading
    }
    
}
