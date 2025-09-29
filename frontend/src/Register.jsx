import { useState } from "react";
import axios from "axios";

export default function Register({ setShowRegister }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/register", { name, email, password });
      alert("User registered, please login");
      setShowRegister(false);
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <form onSubmit={handleRegister} className="bg-white shadow-lg rounded p-6 w-80">
      <h2 className="text-xl font-bold mb-4">Register</h2>
      <input type="text" placeholder="Name"
             className="w-full p-2 border mb-2 rounded"
             onChange={(e) => setName(e.target.value)} />
      <input type="email" placeholder="Email"
             className="w-full p-2 border mb-2 rounded"
             onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password"
             className="w-full p-2 border mb-2 rounded"
             onChange={(e) => setPassword(e.target.value)} />
      <button className="w-full bg-green-600 text-white py-2 rounded mb-2">Register</button>
      <p className="text-sm text-center">
        Already have an account?{" "}
        <span className="text-blue-500 cursor-pointer" onClick={() => setShowRegister(false)}>Login</span>
      </p>
    </form>
  );
}
