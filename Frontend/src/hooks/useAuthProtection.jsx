import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function useAuthProtection() {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const publicRoutes = ["/", "/login", "/signup"];

    // If no token, user should only see public routes
    if (!token) {
      if (!publicRoutes.includes(location.pathname)) {
        navigate("/login");
      }
      setLoading(false);
      setAuthenticated(false);
      return;
    }

    // If token exists, verify it
    fetch("http://localhost:8000/getuser", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error("Invalid token");
        }
        setAuthenticated(true);

        // Authenticated users should NOT see login or signup
        if (location.pathname !== "/dashboard") {
          navigate("/dashboard");
        }
      })
      .catch(() => {
        // Token invalid or request failed → logout user
        localStorage.removeItem("token");
        navigate("/login");
        setAuthenticated(false);
      })
      .finally(() => setLoading(false));
  }, [location.pathname, navigate]);

  return { loading, authenticated };
}