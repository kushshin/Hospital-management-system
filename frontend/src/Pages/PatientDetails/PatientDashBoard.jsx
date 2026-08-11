import React, { useState } from "react";
import axios from "axios";
import PatientProfile from "./PatientProfile";
import PatientInfo from "./PatientInfo";
import MyAppointments from "./MyAppointments";
import AllDoctors from "../DoctorDetails/AllDoctors";
import BookAppointment from "./BookAppointment";

function PatientDashBoard() {
  const [activeTab, setActiveTab] = useState("DashBoard");
  const [selectDoctor, setSelectDoctor] = useState(null);
  return (
    <div>
      <div className="flex gap-4 m-5">
        <div className="border w-80 rounded-lg h-screen">
          <div className="flex flex-col gap-10 p-4">
            <button onClick={() => setActiveTab("DashBoard")}>
              My DashBoard
            </button>
            <button onClick={() => setActiveTab("Profile")}>My profile</button>
            <button onClick={() => setActiveTab("Doctors")}>Doctors</button>
            <button onClick={() => setActiveTab("Appointments")}>
              My Appointments
            </button>
          </div>
        </div>
        <div className="border rounded-lg">
          {activeTab === "DashBoard" ? (
            <PatientInfo />
          ) : activeTab === "Profile" ? (
            <PatientInfo setActiveTab={setActiveTab} />
          ) : activeTab === "EditProfile" ? (
            <PatientProfile />
          ) : activeTab === "Doctors" ? (
            <AllDoctors
              setActiveTab={setActiveTab}
              setSelectDoctor={setSelectDoctor}
            />
          ) : activeTab === "BookAppointment" ? (
            <BookAppointment selectDoctor={selectDoctor} />
          ) : (
            <MyAppointments />
          )}
        </div>
      </div>
    </div>
  );
}

export default PatientDashBoard;
