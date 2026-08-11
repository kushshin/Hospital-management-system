import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
     username: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
     IsActive :{
    type:Boolean,
    default: true
    },
    role: {
        type: String,
         enum:['Patient','Admin','Doctor'],
        default: "Patient",
    },
    
},
{timestamps:true})

const UserModel = mongoose.model ('User',userSchema)
    export default UserModel