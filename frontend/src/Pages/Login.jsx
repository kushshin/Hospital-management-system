import React,{useState} from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';

function Login() {
    const[email,setEmail] = useState("")
    const[password,setPassword] = useState("")

    const navigate = useNavigate();

     const handleSubmit = async (e) => {
        e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3001/api/Auth/login",
        { email, password },
        {
          withCredentials: true,
        },
      );

      console.log(res.data)
      if (res.data.success === true) {
        setEmail("");
        setPassword("");
        window.localStorage.setItem("userID", res.data.userid);
        window.localStorage.setItem("username", res.data.username);
    }
    //  if(res.data.role === "Patient"){
    //      navigate("/patientDashBoard");
    //  }else{
    //     navigate("/")
    //  }
    {res.data.role === "Admin"? navigate("/adminDashBoard") : res.data.role === "Doctor" ? navigate("/doctorDashBoard"): navigate("/patientDashBoard")}
    } catch (error) {
      console.log(error.response?.data);
    }
  };

 
  return (
    <div>
      <div className="flex justify-center m-4">
        <div className=" flex m-4 p-4 bg-blue-200 rounded-lg">
          <img src="./img/registerImage.png" alt="" className="bg-blue-300 rounded-lg"  />
          <div>
            <fieldset className="fieldset  w-xs p-4">
              <legend className="font-bold text-center">SIGNIN</legend>
              <label className="label">Email</label>
              <input type="email" className="input" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)}/>

              <label className="label">Password</label>
              <input type="password" className="input" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>

              <button className="btn bg-blue-500 mt-21" onClick={handleSubmit}>SIGNIN</button>
            
            </fieldset>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
