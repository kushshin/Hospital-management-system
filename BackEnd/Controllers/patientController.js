import express from "express";
import UserModel from "../Models/UserModel.js";
import bcrypt from "bcrypt";
// import jwt from 'jsonwebtoken';
// import DoctorModel from "../Models/DoctorModel.js";
import PatientModel from "../Models/PatientModel.js";

const patientProfile = async (req, res) => {
  console.log(req.body);
  console.log("User:", req.user);
  try {
    const {
      dateOfBirth,
      gender,
      phone,
      address,
      bloodGroup,
      emergencyContact,
      profileImage,
    } = req.body;

    const existingPatient = await PatientModel.findOne({
      userId: req.user.id,
    });

    if (existingPatient) {
      return res.status(400).json({
        success: false,
        message: "Patient profile already exists",
      });
    }

    const patient = new PatientModel({
      userId: req.user.id,
      dateOfBirth,
      gender,
      phone,
      address,
      bloodGroup,
      emergencyContact,
      profileImage,
    });
    await patient.save();
    return res.status(201).json({
      success: true,
      message: "Patient profile created successfully",
      patient,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Patient profile creation failed",
    });
  }
};

const getPatientProfile =async(req,res)=>{
    try {
         const patient = await PatientModel.findOne({
            userId: req.user.id
        }).populate("userId", "username email");

        if (!patient) {
            return res.status(404).json({
                success: false,
                message: "Patient profile not found"
            });
        }

        return res.status(200).json({
            success: true,
            patient
        });
    } catch (error) {
         return res.status(500).json({
            success: false,
            message: "Failed to get patient profile"
        });
    }
}

export { patientProfile ,getPatientProfile};
