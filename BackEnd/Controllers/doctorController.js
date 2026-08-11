import express from 'express'
import UserModel from '../Models/UserModel.js';
import bcrypt from 'bcrypt';
// import jwt from 'jsonwebtoken';
import DoctorModel from '../Models/DoctorModel.js';



const addDoctor=async(req,res)=>{
    console.log(req.body)
    try {
       const{username,email,password,department,specialization,qualification,experience,consultationFee
        ,availability,profileImage
       } = req.body 

       const existingUser = await UserModel.findOne({email:email})
       if(existingUser){
        return res.status(401).json("user already exists")
       }

       const hashedPassword = await bcrypt.hash(password,10)

       const newUser = new UserModel({
        username:username,
        email:email,
        password:hashedPassword,
        role:"Doctor"
       })

       const doctorUser = await newUser.save()

       const Doctor = new DoctorModel({
        userId:newUser._id,
        specialization,
        department,
        qualification,experience,consultationFee
        ,availability,profileImage

       })

       const Newdoctor = await Doctor.save()

return res.status(201).json({success: true,message: "Doctor added successfully",
    Newdoctor  
    });
    } catch (error) {
         return res.status(500).json({
      success: false,
      message: error.message
    });
    }
}


const getDoctors =async(req,res)=>{
    try {
        const doctor = await DoctorModel.find().populate("userId", "username email ")
    //   console.log(doctor)
       return res.status(200).json({
      success: true,
      doctor
    });
    } catch (error) {
         return res.status(500).json({
      success: false,
      message: "Failed to get doctors"
    });
        
    }
}

export{addDoctor,getDoctors}