import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../features/auth/hooks/useAuth";

const PublicRoute = () => {

  const { user } = useAuth();

  if (user) {

    return <Navigate to="/chat" />;

  }

  return <Outlet />;

};

export default PublicRoute;