import express from 'express';
// import http from 'http';
// import {Server} from 'socket.io';

const app = express();
// const server = http.createServer(app)
import dotenv from 'dotenv'
import DBConnection from './DB/DBConnection.js'
import authRouter from './Routes/authRoute.js'
import doctorRouter from './Routes/doctorRoute.js'
import patientRouter from './Routes/patientRoute.js'
import appointmentRouter from './Routes/appointmentRoute.js'
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { validationMiddleware } from './MiddleWares/validationMiddleware.js';


dotenv.config()

const PORT = process.env.PORT || 3000

// const io = new Server(server, {
//   cors: {
//     origin: "http://localhost:5173",
//   },
// });


app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())


app.use('/api/Auth', authRouter)
app.use('/api/Doctor', doctorRouter)
app.use('/api/Patient', patientRouter)
app.use('/api/Appointment',appointmentRouter)

// io.on('connection',(socket)=>{
// // console.log(socket.id)
// socket.on("cartAddNotification",(data)=>{
//     io.emit("addNotification",data)
// })

// socket.on("cartRemoveNotification",(data)=>{
//     io.emit("removeNotification",data)
// })

// })






DBConnection()





app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`)
})