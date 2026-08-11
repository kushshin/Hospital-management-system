import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

  department: {
    type: String,
    enum: [
        "Cardiology",
        "Neurology",
        "Orthopedics",
        "Dermatology",
        "Pediatrics",
        "ENT",
        "Gynecology"
    ]
  },
    specialization: {
      type: String,
      enum: [
        "Heart",
        "Brain",
        "Bone",
        "Skin",
        "Child",
        "Hearing & Dental",
        "Female Private"
    ]
    },

    qualification: {
      type: String,
      required: true
    },

    experience: {
      type: Number,
      required: true
    },

    consultationFee: {
      type: Number,
      required: true
    },

       availability: [
        {
            day: {
                type: String,
                enum: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday"
                ],
                required: true
            },

            startTime: {
                type: String,
                 enum: [
                    "07:00",
                    "08:00",
                    "09:00",
                    "10:00",
                    "11:00",
                    "12:00",                   
                ],
            },

            endTime: {
                type: String,
                enum: [
                    "13:00",
                    "14:00",
                    "15:00",
                    "16:00",
                    "17:00",
                    "18:00",                   
                    "19:00",                   
                ],
            }
        }
    ],

    profileImage: {
      type: String
    }
  },
  {
    timestamps: true
  }
);

const DoctorModel = mongoose.model("Doctor", doctorSchema);
export default DoctorModel