import { Router } from "express";
import { patientProfile,getPatientProfile } from "../Controllers/patientController.js";
import {validationMiddleware} from "../MiddleWares/validationMiddleware.js";
const router = Router()

router.post('/Profile',validationMiddleware,patientProfile)
router.get('/PatientProfile',validationMiddleware,getPatientProfile)


export default router