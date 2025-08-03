import React, { useState } from "react";
import { signup, login } from "./services/authService";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [action, setAction] = useState(""); // "signup" or "login"
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleButtonClick = (type) => {
    setAction(type);
    setShowForm(true);
    setMessage("");
    setUsername("");
    setPassword("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = { username, password };
      if (action === "signup") {
        await signup(user);
        setMessage("Signup successful!");
      } else {
        await login(user);
        setMessage("Login successful!");
      }
    } catch (err) {
      setMessage("Error: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome</h1>
      <button onClick={() => handleButtonClick("signup")}>Sign Up</button>
      <button onClick={() => handleButtonClick("login")} style={{ marginLeft: "10px" }}>
        Login
      </button>
      {showForm && (
        <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
          <div>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div style={{ marginTop: "10px" }}>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" style={{ marginTop: "10px" }}>
            {action === "signup" ? "Sign Up" : "Login"}
          </button>
        </form>
      )}
      {message && <p style={{ marginTop: "20px" }}>{message}</p>}
    </div>
  );
}

export default App;