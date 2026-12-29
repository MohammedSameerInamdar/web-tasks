import { useState } from "react";
import { API } from "./config.js";

function App() {
  const [mode, setMode] = useState("register");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("Please wait...");
    try {
      const res = await fetch(`${API}/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) return setMsg(data.message);
      setPassword("");
      if (mode === "login") {
        localStorage.setItem("token", data.token);
        setToken(data.token);
        setMsg("Logged in");
      } else {
        setMode("login");
        setMsg(data.message);
      }
    } catch {
      setMsg("Could not reach the server");
    }
  };

  const getProtected = async () => {
    setMsg("Please wait...");
    try {
      const res = await fetch(`${API}/protected`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const data = await res.json();
      setMsg(data.message);
    } catch {
      setMsg("Could not reach the server");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setMsg("Logged out");
  };

  return (
    <main>
      <h1>JWT Authentication</h1>
      {token ? (
        <>
          <button onClick={getProtected}>Access protected route</button>
          <button className="plain" onClick={logout}>Log out</button>
        </>
      ) : (
        <form onSubmit={handleSubmit}>
          <h2>{mode === "register" ? "Register" : "Log in"}</h2>
          <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
          <input type="password" placeholder="Password (min 6 characters)" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button>{mode === "register" ? "Register" : "Log in"}</button>
          <button type="button" className="plain" onClick={() => { setMode(mode === "register" ? "login" : "register"); setMsg(""); }}>
            {mode === "register" ? "I already have an account" : "Create a new account"}
          </button>
        </form>
      )}
      {msg && <p>{msg}</p>}
    </main>
  );
}

export default App;
