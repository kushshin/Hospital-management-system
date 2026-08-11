import { Router } from "express";
import { createAppointment } from "../Controllers/appointmentController.js";
import{validationMiddleware} from '../MiddleWares/validationMiddleware.js'
const router = Router()


router.post('/CreateAppointment',validationMiddleware,createAppointment)



export default router