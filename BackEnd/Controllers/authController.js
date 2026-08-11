import express from 'express'
import UserModel from '../Models/UserModel.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';



const registerUser=async(req,res)=>{
    try {
        const{username,email,password} = req.body

         if (!username || !email || !password ) {
      return  res.status(400).json("All fields are required" )
    }
        const userExists = await UserModel.findOne({email:email})
        if(userExists) {
            return res.status(400).json("user already exists")
        }

        const hashedPassword = await bcrypt.hash(password,10)
        const newUser = new UserModel({
            username:username,
            email:email,
            password:hashedPassword,
            role:"Patient"
        })
         const savedUser = await newUser.save()
            res.status(200).json({success :true, message : 'user registered successfully!! please login',user : savedUser})
    } catch (error) {
        return res.status(400).json({error:'user registration failed'})
    }
}

const loginUser =async(req,res)=>{
    try {
        const{email,password} = req.body
          if (!email || !password) {
      return  res.status(400).json("Email and password required" )
    }

     const user = await UserModel.findOne({email:email})
      if (!user){
      return  res.status(401).json("user not found" )
    }
    const isValidPassword = await bcrypt.compare(password ,user.password)

     if(!isValidPassword) {
      return res.status(401).json('Invalid email and password')
    }

    const token = jwt.sign({id : user._id, email : user.email, role: user.role, username : user.username},process.env.SECRET_KEY)
      res.cookie("Token",token,{httpOnly: true,secure:true, sameSite:'None'})
            res.status(200).json({userid : user._id , username : user.username, email : user.email ,role:user.role,success :true, message : 'user loggedIn successfully!! '})

    } catch (error) {
        return res.status(400).json("user login failed")
    }
}

// const getUser=async(req,res)=>{
//     console.log({"user": req.user})
//     try {
//         console.log({"tokenrecieved" : req.cookies})
//     } catch (error) {
        
//     }
// }

const logoutUser = async(req,res)=>{
    try {
        res.clearCookie("Token",{httpOnly: true,secure:true, sameSite:'None'})
         res.status(200).json({success: true,message: "Logged out successfully"});
    } catch (error) {
         return  res.status(400).json( 'failed to logout')
    }

}
export {registerUser,loginUser,logoutUser}