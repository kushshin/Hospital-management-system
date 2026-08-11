import AppointmentModel from "../Models/AppointmentModel.js";
import PatientModel from "../Models/PatientModel.js";
import DoctorModel from "../Models/DoctorModel.js";

const createAppointment = async (req, res) => {
  console.log(req.body)
  try {
    const {
      doctorId,
      appointmentDate,
      appointmentTime,
      reason,
    } = req.body;

   
    if (!doctorId || !appointmentDate || !appointmentTime) {
      return res.status(400).json({
        success: false,
        message: "Doctor, date and time are required",
      });
    }

   
    const patient = await PatientModel.findOne({
      userId: req.user.id,
    });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient profile not found",
      });
    }

   
    const doctor = await DoctorModel.findById(doctorId);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found",
      });
    }

   
    const existingAppointment = await AppointmentModel.findOne({
      doctorId,
      appointmentDate,
      appointmentTime,
      status: {
        $in: ["Pending", "Confirmed"],
      },
    });

    if (existingAppointment) {
      return res.status(400).json({
        success: false,
        message: "This time slot is already booked",
      });
    }

   
    const appointment = new AppointmentModel({
      patientId: patient._id,
      doctorId,
      appointmentDate,
      appointmentTime,
      reason,
    });

    await appointment.save();

    return res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      appointment,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Appointment creation failed",
      error: error.message,
    });
  }
};

// const getMyAppointments=async(req,res)=>{
//   try {
//     const patient = await AppointmentModel.findOne({userId:req.user.id})
//   } catch (error) {
    
//   }
// }

export { createAppointment };