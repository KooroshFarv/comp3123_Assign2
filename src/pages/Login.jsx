import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault();
     try {
    const res = await API.post("/auth/login", { email, password })
    login(res.data.token);
    navigate("/employees");
  } catch (err) {
    console.log("LOGIN ERROR:", err); 
    const msg =
      err.response?.data?.message ||
      err.message ||
      "Login failed";
    setError(msg);
  }

  }

  return (
    <div style={{
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  background: "#f4f4f4"
}}>
  <div style={{
    width: "350px",
    background: "white",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
  }}>
    
    <h2 style={{
      textAlign: "center",
      marginBottom: "20px",
      fontSize: "24px",
      fontWeight: "600",
      color: "#333"
    }}>
      Login
    </h2>

    {error && (
      <p style={{ color: "red", textAlign: "center", marginBottom: "10px" }}>
        {error}
      </p>
    )}

    <form onSubmit={handleSubmit}>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "15px"
        }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "20px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "15px"
        }}
      />

      <button
        type="submit"
        style={{
          width: "100%",
          padding: "12px",
          border: "none",
          borderRadius: "8px",
          background: "black",
          color: "white",
          fontSize: "16px",
          fontWeight: "600",
          cursor: "pointer"
        }}>
        Login
      </button>
    </form>

    <p
      style={{
        textAlign: "center",
        marginTop: "15px"
      }}>
      No account?{" "}
      <Link to="/signup" style={{ color: "blue", fontWeight: "600" }}>
        Signup
      </Link>
    </p>

  </div>
</div>

  )
}
