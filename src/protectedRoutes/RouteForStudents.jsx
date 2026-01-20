import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export default function RouteForStudents({ element }) {
  const { user } = useContext(AuthContext);

  if (!user || user.role !== 'student') {
    return <Navigate to="/login" replace />;
  }

  return element;
}
