import { Router } from "express";
//import Controllers
import {getAllTeachers, getTeacher, createTeacher, updateTeacher} from "../controller/teacher.controller.js";


const router = Router();

//Teacher EndPoints
router.route("/").post(createTeacher);
router.route("/").get(getAllTeachers);
router.route("/:id").get(getTeacher);
router.route("/:id").put(updateTeacher);
// router.route("/:id").delete(deleteTeacher);



export default router;