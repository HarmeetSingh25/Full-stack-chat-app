import { RouterProvider } from "react-router-dom";
import router from "./app.routes";
import { useEffect } from "react";
import { useAuth } from "../features/auth/hooks/useAuth";
import { useDispatch } from "react-redux";


const App = () => {
const dispatch = useDispatch()
  const { getme } = useAuth()
 useEffect(()=>{
   getme()
},[])
  return <RouterProvider router={router} />;

};

export default App;