import React,{useState} from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';

function Register() {
     const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: "",
  });

const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    // console.log(e.target.value)
    setUserData((prev) => ({ ...prev, [name]: value }));
  };

   const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3001/api/Auth/register",
        userData,
      );
      setUserData({ username: "", email: "", password: "" });
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <div className="flex justify-center m-4">
        <div className=" flex m-4 p-4 bg-blue-200 rounded-lg">
          <img src="./img/registerImage.png" alt="" className="bg-blue-300 rounded-lg"  />
          <div>
            <fieldset className="fieldset  w-xs p-4">
              <legend className="font-bold text-center">SIGNUP</legend>

              <label className="label">username</label>
              <input type="username" className="input" placeholder="Username" name="username" value={userData.username} onChange={handleChange}/>

              <label className="label">Email</label>
              <input type="email" className="input" placeholder="Email" name="email" value={userData.email} onChange={handleChange}/>

              <label className="label">Password</label>
              <input type="password" className="input" placeholder="Password" name="password" value={userData.password} onChange={handleChange} />

              <button className="btn bg-blue-500 mt-4" onClick={handleSubmit}>SIGNUP</button>
            </fieldset>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
