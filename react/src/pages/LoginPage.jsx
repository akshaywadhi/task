import { useState } from "react";
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

function LoginPage() {
  const [form, setForm] = useState({ username: "", password: "" })
  const navigate = useNavigate()
  const { login } = useAuth()


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users") || "[]")

    const user = users.find(
      (u) => u.username === form.username && u.password === form.password
    )

    if (!user) {
      return alert("Invalid username or password")
    }

    login(user);
    navigate("/products")
  };

  return (
    <div className="custom-bg flex items-center justify-center min-height-screen px-8 py-20">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-4">Login</h2>

        

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            name="username"
            placeholder="Username"
            className="w-full border border-solid border-[#a3c2c2] rounded-xl px-3 py-2 text-sm"
            value={form.username}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full border border-solid border-[#a3c2c2] rounded-xl px-3 py-2 text-sm"
            value={form.password}
            onChange={handleChange}
          />

        

          <button
            type="submit"
            className="w-full bg-[#9c0de3] hover:bg-[#6904ca] text-white py-3 rounded-2xl text-lg font-bold mt-3"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage
