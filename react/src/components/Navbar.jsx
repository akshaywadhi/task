import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import logo from '../assets/Logom.png'

function Navbar() {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout();
    navigate("/")
  };

  return (
    <nav className="w-full bg-gray-200 shadow-lg px-6 py-5 flex items-center justify-between ">

      <Link to="/">
        <img src={logo} alt="logo" className=" rounded"/>
      </Link>

 
      <div className="flex items-center justify-center gap-6">
        {!currentUser ? (
          <>
            <Link
              to="/login"
              className="px-6 py-3 rounded-xl font-bold bg-gray-900     text-white hover:bg-[#6904ca]"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-6 py-3  rounded-xl font-bold bg-gray-900  text-white hover:bg-[#6904ca]"
            >
              Signup
            </Link>
          </>
        ) : (
          <>
            <span className="text-gray-700 text-sm">
              Welcome, <span className="font-bold">{currentUser.username}</span>
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-1.5 rounded-lg bg-red-700 text-white hover:bg-red-600 text-sm font-bold"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar
