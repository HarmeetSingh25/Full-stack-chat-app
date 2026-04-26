import { createBrowserRouter } from "react-router-dom";

import AuthLayout from "../components/layout/AuthLayout.jsx";
import MainLayout from "../components/layout/MainLayout.jsx";

import Login from "../features/auth/pages/Login.jsx";
import Register from "../features/auth/pages/Register.jsx";
import Chat from "../features/chat/pages/chat.jsx";
import ProtectedRoute from "../components/navigator/ProtectedRoute.jsx";
import Home from "../features/auth/pages/Home.jsx";
import PublicRoute from "../components/navigator/PublicRoute.jsx";

const router = createBrowserRouter([

  {
     element: <PublicRoute />,
     children:[
      {  element: <AuthLayout />,
 
     children: [
 
       {
         path: "/login",
         element: <Login />
       },
 
       {
         path: "/register",
         element: <Register />
       }
 
     ]
 }
     ]
   
   },
     

  {
    element: <ProtectedRoute />,

    children: [

      {
        element: <MainLayout />,

        children: [

          {
            path: "/",
            element: <Home />
          },
          {
            path: "/chat",
            element: <Chat />
          }

        ]

      }

    ]

  }

]);

export default router;