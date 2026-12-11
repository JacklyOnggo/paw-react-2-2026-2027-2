import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router";

function ProtectedLayout() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("paw2-token");
    if (!token) {
      navigate("/");
    }
  }, [navigate]);

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex flex-1">
        <Outlet />
      </main>
    </div>
  );
}

export default ProtectedLayout;
