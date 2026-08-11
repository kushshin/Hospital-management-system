import React, { useState } from "react";
import axios from "axios";

function PatientProfile() {
  const [profileData, setProfileData] = useState({
    dateOfBirth: "",
    gender: "",
    phone: "",
    address: "",
    bloodGroup: "",
    emergencyContact: "",
    profileImage: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3001/api/Patient/Profile",profileData,
        { withCredentials: true },
      );
      setProfileData({
        dateOfBirth: "",
        gender: "",
        phone: "",
        address: "",
        bloodGroup: "",
        emergencyContact: "",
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
          <legend className="fieldset-legend">Patient Profile</legend>

          <label className="label">Date of Birth</label>
          <input
            type="Date"
            value={profileData.dateOfBirth}
            name="dateOfBirth"
            className="input"
            placeholder="Date of Birth"
            onChange={handleChange}
          />

          <label className="label">Gender</label>
          <input
            type="text"
            value={profileData.gender}
            name="gender"
            className="input"
            placeholder="gender"
            onChange={handleChange}
          />
          <label className="label">Phone</label>
          <input
            type="text"
            value={profileData.phone}
            name="phone"
            className="input"
            placeholder="Phone"
            onChange={handleChange}
          />
          <label className="label">Address</label>
          <input
            type="text"
            value={profileData.address}
            name="address"
            className="input"
            placeholder="Address"
            onChange={handleChange}
          />
          <label className="label">Blood Group</label>
          <input
            type="text"
            value={profileData.bloodGroup}
            name="bloodGroup"
            className="input"
            placeholder="Blood Group"
            onChange={handleChange}
          />
          <label className="label">Emergency Contact</label>
          <input
            type="text"
            value={profileData.emergencyContact}
            name="emergencyContact"
            className="input"
            placeholder="Emergency Contact"
            onChange={handleChange}
          />
          <input type="file" className="file-input file-input-accent" />

          <button className="btn btn-neutral mt-4" onClick={handleSubmit}>
            Submit
          </button>
        </fieldset>
      </div>
    </div>
  );
}

export default PatientProfile;
