import { useState } from "react";
import Home from "./Home";
import Login from "./Login";

export default function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(null);

  const handleLoginSuccess = (enteredName) => {
    setUser(enteredName);
    setShowLogin(false);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div>
      {showLogin ? (
        <Login
          onLoginSuccess={handleLoginSuccess}
          onBack={() => setShowLogin(false)}
        />
      ) : (
        <Home
          user={user}
          onOpenLogin={() => setShowLogin(true)}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}
