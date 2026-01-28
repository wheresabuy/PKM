import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("login"); // "login" | "register"

  // dipanggil dari Login / Register
  const handleAuthSuccess = (userData) => {
    setUser(userData);
  };

  // belum login → login page
  if (!user && page === "login") {
    return (
      <Login
        onLogin={handleAuthSuccess}
        goRegister={() => setPage("register")}
      />
    );
  }

  // belum login → register page
  if (!user && page === "register") {
    return (
      <Register
        onRegister={handleAuthSuccess}
        goLogin={() => setPage("login")}
      />
    );
  }

  // sudah login → dashboard
  return <Dashboard user={user} />;
}
