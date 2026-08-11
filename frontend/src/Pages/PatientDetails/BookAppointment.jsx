import React, { useState } from "react";
import axios from "axios";

function BookAppointment({ selectDoctor }) {
  const [doctor, setDoctor] = useState(selectDoctor);
  const [appointmentData, setAppointmentData] = useState({
    doctorId:doctor._id,
    appointmentDate: "",
    appointmentTime: "",
    reason: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAppointmentData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
      e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3001/api/Appointment/CreateAppointment",
        appointmentData,
         { withCredentials: true },
      );
       setAppointmentData({
        appointmentDate: "",
    appointmentTime: "",
    reason: "",
       })
    } catch (error) {
      console.log(error)
    }
  };

  return (
    <div className="flex gap-10">
      <div
        key={doctor._id}
        className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition duration-300"
      >
        {/* Doctor Image */}
        <div className="relative bg-blue-50 h-56 flex justify-center items-end">
          <img
            src={doctor.profileImage}
            alt={doctor.userId?.username || "Doctor"}
            className="h-full w-full object-cover"
          />

          {/* Department Badge */}
          <div className="absolute top-4 left-4">
            <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
              {doctor.department}
            </span>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-5">
          {/* Doctor Name */}
          <h2 className="text-xl font-bold text-gray-800">
           {doctor.userId?.username}
          </h2>

          {/* Specialization */}
          <p className="text-blue-600 font-medium mt-1">
            {doctor.specialization}
          </p>

          {/* Qualification */}
          <p className="text-sm text-gray-500 mt-2">{doctor.qualification}</p>

          {/* Doctor Details */}
          <div className="grid grid-cols-2 gap-3 mt-5">
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-400">Experience</p>

              <p className="font-semibold text-gray-700">
                {doctor.experience} Years
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-400">Consultation</p>

              <p className="font-semibold text-gray-700">
                ₹{doctor.consultationFee}
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="mt-4">
            <p className="text-sm text-gray-500">📧 {doctor.userId?.email}</p>
          </div>

          {/* Button */}
        </div>
      </div>
      <div className="w-100 m-10">
        <label className="label">appointment Date</label>
        <input
          type="Date"
          value={appointmentData.appointmentDate}
          name="appointmentDate"
          className="input"
          placeholder="appointment Date"
          onChange={handleChange}
        />
        <label className="label">appointment Time</label>
        <input
          type="text"
          value={appointmentData.appointmentTime}
          name="appointmentTime"
          className="input"
          placeholder="appointment Time"
          onChange={handleChange}
        />
        <label className="label">Reason for Visit</label>
        <textarea
          value={appointmentData.reason}
          name="reason"
          className="input"
          placeholder="Reason"
          onChange={handleChange}
        />
      

        <button
          className=" mt-5 bg-blue-600
             hover:bg-blue-700 text-white font-semibold py-3
              rounded-xl transition duration-300"
          onClick={handleSubmit}
        >
          confirm Appointment
        </button>
      </div>
    </div>
  );
}

export default BookAppointment;
