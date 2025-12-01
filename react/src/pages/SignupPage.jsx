import { useState } from "react"
import { useNavigate } from "react-router-dom"

function SignupPage() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  const navigate = useNavigate()


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  };

  const handleSubmit = (e) => {
    e.preventDefault();
   

    if (!form.username || !form.email || !form.password || !form.confirmPassword) {
      return alert("please fill all the fields")
    }

    if (form.password !== form.confirmPassword) {
      return alert("password does not match")
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const exists = users.find((u) => u.username === form.username)

    if (exists) {
      return alert("username already exist")
    }

    const newUser = {
      username: form.username,
      email: form.email,
      password: form.password,
    }

    const updated = [...users, newUser]
    localStorage.setItem("users", JSON.stringify(updated))

    navigate("/login")
  };

  return (
    <div className="custom-bg flex items-center justify-center px-4 py-20">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Signup</h2>

        

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            name="username"
            placeholder="Username"
            className="w-full border border-solid border-[#a3c2c2] rounded-xl px-3 py-2 text-sm"
            value={form.username}
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email"
            className="w-full border border-solid border-[#a3c2c2] rounded-xl px-3 py-2 text-sm"
            value={form.email}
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

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            className="w-full border border-solid border-[#a3c2c2] rounded-xl px-3 py-2 text-sm"
            value={form.confirmPassword}
            onChange={handleChange}
          />

        

          <button
            type="submit"
            className="w-full bg-[#9c0de3] hover:bg-[#6904ca] text-white py-4 rounded-xl text-lg font-bold mt-3"
          >
            Signup
          </button>
        </form>
      </div>
    </div>
  )
}

export default SignupPage
