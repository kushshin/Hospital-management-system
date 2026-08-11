import React, { useState, useEffect } from "react";
import axios from "axios";

function PatientInfo({ setActiveTab }) {
  const [patientInfo, setPatientInfo] = useState({});

  const getPatient = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3001/api/Patient/PatientProfile",
        { withCredentials: true }
      );

      setPatientInfo(res.data.patient);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getPatient();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* Heading */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          My Dashboard
        </h1>

        <p className="text-gray-500 mt-1">
          Welcome back, {patientInfo.userId?.username}
        </p>
      </div>

      {/* Main Profile Card */}
      <div className="max-w-4xl bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

        {/* Top Section */}
        <div className="bg-blue-600 h-32 relative">

          {/* Profile Image */}
          <div className="absolute left-8 top-16">

            <div className="w-28 h-28 rounded-full border-4 border-white overflow-hidden bg-gray-200 shadow-md">

              <img
                src={
                  patientInfo.profileImage ||
                  "https://via.placeholder.com/150"
                }
                alt="Patient"
                className="w-full h-full object-cover"
              />

            </div>

          </div>
        </div>

        {/* Patient Name */}
        <div className="pt-16 px-8 pb-6">

          <div className="flex justify-between items-start">

            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {patientInfo.userId?.username}
              </h2>

              <p className="text-gray-500 mt-1">
                {patientInfo.userId?.email}
              </p>
            </div>

            <button
              className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition"
              onClick={() => setActiveTab("EditProfile")}
            >
              Edit Profile
            </button>

          </div>

          {/* Divider */}
          <div className="border-t border-gray-100 my-6"></div>

          {/* Personal Information */}
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Personal Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Gender */}
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-sm text-gray-400">
                Gender
              </p>

              <p className="font-semibold text-gray-700 mt-1">
                {patientInfo.gender || "Not provided"}
              </p>
            </div>

            {/* Date of Birth */}
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-sm text-gray-400">
                Date of Birth
              </p>

              <p className="font-semibold text-gray-700 mt-1">
                {patientInfo.dateOfBirth
                  ? new Date(patientInfo.dateOfBirth).toLocaleDateString()
                  : "Not provided"}
              </p>
            </div>

            {/* Phone */}
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-sm text-gray-400">
                Phone
              </p>

              <p className="font-semibold text-gray-700 mt-1">
                {patientInfo.phone || "Not provided"}
              </p>
            </div>

            {/* Blood Group */}
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-sm text-gray-400">
                Blood Group
              </p>

              <p className="font-semibold text-red-600 mt-1">
                {patientInfo.bloodGroup || "Not provided"}
              </p>
            </div>

          </div>

          {/* Contact Information */}
          <h3 className="text-lg font-semibold text-gray-800 mt-8 mb-4">
            Contact Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-sm text-gray-400">
                Address
              </p>

              <p className="font-semibold text-gray-700 mt-1">
                {patientInfo.address || "Not provided"}
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-sm text-gray-400">
                Emergency Contact
              </p>

              <p className="font-semibold text-gray-700 mt-1">
                {patientInfo.emergencyContact || "Not provided"}
              </p>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}

export default PatientInfo;