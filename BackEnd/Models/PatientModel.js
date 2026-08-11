import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
   {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

   dateOfBirth: {
    type: Date,
    required: true
},

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      required: true
    },

    phone: {
      type: String,
      required: true
    },

    address: {
      type: String,
      required: true
    },

    bloodGroup: {
      type: String,
      enum: [
        "A+","A-",
        "B+","B-",
        "AB+","AB-",
        "O+","O-"
      ]
    },

    emergencyContact: {
      type: String
    },

    profileImage: {
      type: String
    }
  },
  {
    timestamps: true
  }
);

const PatientModel = mongoose.model("Patient", patientSchema);
export default PatientModel