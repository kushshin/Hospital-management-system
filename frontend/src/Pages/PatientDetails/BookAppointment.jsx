import React, { useState } from "react";

function BookAppointment({ selectDoctor }) {
  const [doctor, setDoctor] = useState(selectDoctor);

  return (
    <div>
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
            Dr. {doctor.userId?.username}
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
          <button className="w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition duration-300">
            confirm Appointment
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookAppointment;
