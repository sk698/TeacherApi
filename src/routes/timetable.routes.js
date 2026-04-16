import { Router } from "express";
//import Controllers
import {} from "../controller/timetable.controller.js";


const router = Router();

//Timetable EndPoints
router.route("/:ecode").post(getTimetable);



export default router;