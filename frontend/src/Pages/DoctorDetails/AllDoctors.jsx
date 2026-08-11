import React, { useState, useEffect } from "react";
import axios from "axios";

function AllDoctors({ setActiveTab,setSelectDoctor }) {
  const [doctorInfo, setDoctorInfo] = useState([]);

  const getDoctors = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3001/api/Doctor/allDoctor"
      );
// console.log(res.data.doctor)
      setDoctorInfo(res.data.doctor);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getDoctors();
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen p-6">

      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Our Doctors
        </h1>

        <p className="text-gray-500 mt-2">
          Find the right specialist for your healthcare needs.
        </p>
      </div>

      {/* Doctor Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

        {doctorInfo.map((doc) => (

          <div
            key={doc._id}
            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition duration-300"
          >

            {/* Doctor Image */}
            <div className="relative bg-blue-50 h-56 flex justify-center items-end">

              <img
                src={doc.profileImage}
                alt={doc.userId?.username || "Doctor"}
                className="h-full w-full object-cover"
              />

              {/* Department Badge */}
              <div className="absolute top-4 left-4">
                <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  {doc.department}
                </span>
              </div>

            </div>

            {/* Card Content */}
            <div className="p-5">

              {/* Doctor Name */}
              <h2 className="text-xl font-bold text-gray-800">
                Dr. {doc.userId?.username}
              </h2>

              {/* Specialization */}
              <p className="text-blue-600 font-medium mt-1">
                {doc.specialization}
              </p>

              {/* Qualification */}
              <p className="text-sm text-gray-500 mt-2">
                {doc.qualification}
              </p>

              {/* Doctor Details */}
              <div className="grid grid-cols-2 gap-3 mt-5">

                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-400">
                    Experience
                  </p>

                  <p className="font-semibold text-gray-700">
                    {doc.experience} Years
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-400">
                    Consultation
                  </p>

                  <p className="font-semibold text-gray-700">
                    ₹{doc.consultationFee}
                  </p>
                </div>

              </div>

              {/* Email */}
              <div className="mt-4">
                <p className="text-sm text-gray-500">
                  📧 {doc.userId?.email}
                </p>
              </div>

              {/* Button */}
              <button
                className="w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition duration-300"
                onClick={() =>{setSelectDoctor(doc);setActiveTab("BookAppointment")}}
              >
                Book Appointment
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default AllDoctors;