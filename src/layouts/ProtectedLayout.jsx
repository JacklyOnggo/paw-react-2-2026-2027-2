import React from "react";
import { Outlet, useNavigate } from "react-router";

const ProtectedLayout = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const isLogin = localStorage.getItem("isLogin");
    if (!isLogin) {
      navigate("/");
    }
  }, []);
  return (
    <div>
      <h1>Protected Layout</h1>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default ProtectedLayout;
