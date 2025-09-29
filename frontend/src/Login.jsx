import { useState } from "react";
import axios from "axios";

export default function Login({ setUser, setShowRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/login", { email, password });
      localStorage.setItem("token", res.data.token);
      setUser(res.data.user);
    } catch {
      alert("Login failed");
    }
  };

  return (
    <form onSubmit={handleLogin} className="bg-white shadow-lg rounded p-6 w-80">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <input type="email" placeholder="Email"
             className="w-full p-2 border mb-2 rounded"
             onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password"
             className="w-full p-2 border mb-2 rounded"
             onChange={(e) => setPassword(e.target.value)} />
      <button className="w-full bg-blue-600 text-white py-2 rounded mb-2">Login</button>
      <p className="text-sm text-center">
        Don't have an account?{" "}
        <span className="text-blue-500 cursor-pointer" onClick={() => setShowRegister(true)}>Register</span>
      </p>
    </form>
  );
}
