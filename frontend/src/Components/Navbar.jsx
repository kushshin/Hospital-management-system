import { useState } from "react";
import { Menu, X, House } from "lucide-react";
import { Link ,useNavigate} from "react-router-dom";
import axios from 'axios';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const username = window.localStorage.getItem("username");
  console.log(username)
  const navigate = useNavigate()
  const navLinks = [
    "About",
    "Services",
    "Doctors",
    "News",
    "Contacts",
    "Appointments",
  ];

  const handleLogout = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3001/api/Auth/logout",
        {},
        {
          withCredentials: true,
        },
      );
      console.log(res.data);
      window.localStorage.clear("");
      navigate("/home");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <header className="sticky overflow-hidden top-0 z-50 w-full border-b border-gray-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Logo */}
        {/* <div className="w-40  ">
         <a href="#home"><img src="" alt="" /></a> 
        </div> */}
        <h1>{username}</h1>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          <Link to="/home">
            <House className="w-10 h-10 text-blue-300" />
          </Link>
          {navLinks.map((item) => (
            <Link
              key={item}
              to={`/${item.toLowerCase()}`}
              className="text-[15px] font-medium text-gray-700 transition-all duration-300 hover:text-blue-700"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* Desktop Button */}

          <div className="flex">
            <Link
              to={`${username ? "/appointment" :"/register"}`}
              className="hidden rounded-l-full bg-blue-300 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-400 lg:block"
            >
              {username ? "Appointment" : "SIGNUP"}
            </Link>
            <Link
              to={`${username ? "/home":"/login"}`}
              className="hidden rounded-r-full text-blue-300 px-5 py-3 text-sm font-semibold border border-blue-300 transition-all duration-300 hover:bg-blue-200 hover:text-white lg:block"
              onClick={username ? handleLogout : undefined}
            >
              {username ? "Logout" : "SIGNIN"}
            </Link>
          </div>
       

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-md p-2 lg:hidden"
        >
          {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-gray-200 bg-white lg:hidden">
          <nav className="flex flex-col">
            {navLinks.map((item) => (
              <Link
                key={item}
                to={`${item.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="border-b border-gray-100 px-6 py-4 text-gray-700 transition hover:bg-gray-50"
              >
                {item}
              </Link>
            ))}

            <div className="p-6">
              <button className="w-full rounded-lg bg-blue-700 py-3 font-semibold text-white hover:bg-blue-800">
                Appointment
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
