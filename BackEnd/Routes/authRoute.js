import { Router } from "express";
import { registerUser,loginUser,logoutUser} from "../Controllers/authController.js";
// import { validationMiddleware } from "../MiddleWares/validationMiddleware.js";
const router = Router()

router.post('/register',registerUser)
router.post('/login',loginUser)
// router.get('/protectedRoute',validationMiddleware,getUser)
router.post('/logout',logoutUser)

export default router