import { Router } from "express";
import { addDoctor,getDoctors} from "../Controllers/doctorController.js";
import { validationMiddleware } from "../MiddleWares/validationMiddleware.js";
const router = Router()

router.post('/registerDoctor',validationMiddleware,addDoctor)
router.get('/allDoctor',getDoctors)


export default router