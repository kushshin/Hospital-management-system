import React, { useState } from "react";
import axios from "axios";

function AddDoctor() {
  const [doctorData, setDoctorData] = useState({
    username:"",
    email:"",
    password:"",
    specialization: "",
    department: "",
    qualification: "",
    experience: "",
    consultationFee: "",
     availability: [
    {
      day: "",
      startTime: "",
      endTime: ""
    }
  ],
    profileImage: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDoctorData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvailability=(e)=>{
    const{name,value} = e.target
     setDoctorData((prev) => ({
    ...prev,
    availability: [
      {
        ...prev.availability[0],
        [name]: value
      }
    ]
  }));
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3001/api/Doctor/registerDoctor",
        doctorData,
        { withCredentials: true },
      );
      setDoctorData({
        username:"",
        email:"",
        password:"",
        specialization: "",
        department: "",
        qualification: "",
        experience: "",
        consultationFee: "",
         availability: [
    {
      day: "",
      startTime: "",
      endTime: ""
    }
  ],
        profileImage: "",
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div className="flex justify-center m-10">
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <legend className="fieldset-legend">Doctor Profile</legend>

          <label className="label">Username</label>
          <input
            type="text"
            value={doctorData.username}
            name="username"
            className="input"
            placeholder="Username"
            onChange={handleChange}
          />
          <label className="label">Email</label>
          <input
            type="text"
            value={doctorData.email}
            name="email"
            className="input"
            placeholder="Email"
            onChange={handleChange}
          />
          <label className="label">Password</label>
          <input
            type="password"
            value={doctorData.password}
            name="password"
            className="input"
            placeholder="Password"
            onChange={handleChange}
          />
          <label className="label">Specialization</label>
          <select name="specialization" value={doctorData.specialization}
            onChange={handleChange} className="border border-gray-300 rounded-[3px] p-3">
            <option value="">Select Specialization</option>
            <option value="Heart">Heart</option>
            <option value="Brain">Brain</option>
            <option value="Bone">Bone</option>
            <option value="Skin">Skin</option>
            <option value="Child">Child</option>
            <option value="Hearing & Dental">Hearing & Dental</option>
            <option value="Female Private">Female Private</option>
          </select>
          {/* <label className="label">Specialization</label>
          <input
            type="text"
            value={doctorData.specialization}
            name="specialization"
            className="input"
            placeholder="specialization"
            onChange={handleChange}
          /> */}

          <label className="label">Department</label>
          <select name="department" value={doctorData.department}
            onChange={handleChange} className="border border-gray-300 rounded-[3px] p-3">
            <option value="">Select department</option>
            <option value="Cardiology">Cardiology</option>
            <option value="Neurology">Neurology</option>
            <option value="Orthopedics">Orthopedics</option>
            <option value="Dermatology">Dermatology</option>
            <option value="Pediatrics">Pediatrics</option>
            <option value="ENT">ENT</option>
            <option value="Gynecology">Gynecology</option>
          </select>
          <label className="label">Qualification</label>
          <input
            type="text"
            value={doctorData.qualification}
            name="qualification"
            className="input"
            placeholder="qualification"
            onChange={handleChange}
          />
          <label className="label">Experience</label>
          <input
            type="text"
            value={doctorData.experience}
            name="experience"
            className="input"
            placeholder="experience"
            onChange={handleChange}
          />
          <label className="label">Consultation Fee</label>
          <input
            type="text"
            value={doctorData.consultationFee}
            name="consultationFee"
            className="input"
            placeholder="consultation Fee"
            onChange={handleChange}
          />
          <label className="label">Availability</label>
          <div className="flex gap-2">

            {/*  */}
            <select
            value={doctorData.availability[0]?.day}
            name="day" onChange={handleAvailability} className=" border border-gray-300 rounded-[3px] p-2.5" >
              <option value="">Select Day</option>
              <option value="Monday">Monday</option>
              <option value="Tuesday">Tuesday</option>
              <option value="Wednesday">Wednesday</option>
              <option value="Thursday">Thursday</option>
              <option value="Friday">Friday</option>
              <option value="Saturday">Saturday</option>
              <option value="Sunday">Sunday</option>
            </select>
          {/* <input
            type="text"
            name="day"
            className="input"
            placeholder="Day"
            onChange={handleAvailability}
            /> */}
          {/* <input
            type="text"
            value={doctorData.availability[0]?.startTime}
            name="startTime"
            className="input"
            placeholder="StartTime"
            onChange={handleAvailability}
          /> */}
           <select
            value={doctorData.availability[0]?.startTime}
            name="startTime" onChange={handleAvailability} className=" border border-gray-300 rounded-[3px] p-2.5" >
              <option value="">Select StartTime</option>
              <option value="07:00">07:00</option>
              <option value="08:00">08:00</option>
              <option value="09:00">09:00</option>
              <option value="10:00">10:00</option>
              <option value="11:00">11:00</option>
              <option value="12:00">12:00</option>
            </select>
            <select
            value={doctorData.availability[0]?.endTime}
            name="endTime" onChange={handleAvailability} 
            className=" border border-gray-300 rounded-[3px] p-2.5 text-gray-400" >
              <option value="">Select EndTime</option>
              <option value="13:00">13:00</option>
              <option value="14:00">14:00</option>
              <option value="15:00">15:00</option>
              <option value="16:00">16:00</option>
              <option value="17:00">17:00</option>
              <option value="18:00">18:00</option>
              <option value="19:00">19:00</option>
            </select>
          {/* <input
            type="text"
            value={doctorData.availability[0]?.endTime}
            name="endTime"
            className="input"
            placeholder="EndTime"
            onChange={handleAvailability}
          /> */}
            </div>
          <input type="file" className="file-input file-input-accent" />

          <button className="btn btn-neutral mt-4" onClick={handleSubmit}>
            Submit
          </button>
        </fieldset>
      </div>
    </div>
  );
}

export default AddDoctor;
