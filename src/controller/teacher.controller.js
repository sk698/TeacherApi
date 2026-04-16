import db from '../db/index.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';


const createTeacher = asyncHandler(async (req, res) => {
    const { name, subject } = req.body;
    const newTeacher = await db.query('INSERT INTO teachers (name, subject) VALUES ($1, $2) RETURNING *', [name, subject]);
    return res.status(201).json(
        new ApiResponse(
            201,
            newTeacher[0],
            "Teacher created successfully"
        )
    );
});

const getAllTeachers = asyncHandler(async (req, res) => {
    const teachers = await db.query('SELECT * FROM teachers');
    return res.status(200).json(teachers);
});

const getTeacher = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const teacher = await db.query('SELECT * FROM teachers WHERE id = $1', [id]);
    if (!teacher.length) {
        return res.status(404).json({ message: 'Teacher not found' });
    }
    return res.status(200).json(
        new ApiResponse(
            200,
            teacher[0],
            "Teacher retrieved successfully"
        )
    );
})


const updateTeacher = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { name, subject } = req.body;
    const updatedTeacher = await db.query('UPDATE teachers SET name = $1, subject = $2 WHERE id = $3 RETURNING *', [name, subject, id]);
    if (!updatedTeacher.length) {
        return res.status(404).json({ message: 'Teacher not found' });
    }
        res.status(200).json(updatedTeacher[0]);
})



export {getAllTeachers, getTeacher, createTeacher, updateTeacher}