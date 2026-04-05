import { Router } from "express";
//import Controllers
import {getAllTeachers, getTeacher} from "../controller/teacher.controller.js";


const router = Router();

//Teacher EndPoints
router.route("/").post(getAllTeachers);
router.route("/:ecode").post(getTeacher);



export default router;