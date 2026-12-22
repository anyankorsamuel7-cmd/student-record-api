// Create CRUD routes
const express = require("express");

const router = express.Router();

const {students, generatedId} = require ("../data/studentStore");

// Validate student information
function validateStudent(data) {
    const { name, email, course, level } = data;

    if (typeof name !== "string" ||
        !name.trim() ||
        typeof email !== "string" ||
        !email.trim() ||
        typeof course !== "string" ||
        !course.trim() ||
        level === undefined ||
        level === null ||
        level === ""
    ){
        return "All fields are required.";
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!validEmail.test(email.trim())){
        return "Please provide a valid email address."
    }

    if(!Number.isInteger(Number(level)) || Number(level) <=0 ){
        return "level must be a positive interger"
    }
    return null;
}

// GET: View all students
router.get("/", (req, res) => {     // This receives GET requests and returns all students records.
    res.status(200).json({
        success: true,
        message: "Students retrieved successfully",
        count: students.length,
        data: students
    });
});

// Get: View one student by id
router.get("/:id", (req, res) => {      // This uses the student's ID to locate and return a particular record.
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
     return res.status(400).json({
        success: false,
        message: "Invalid student ID."
     });
    }

    const student = students.find(
        student => student.id === id
    );

    if(!student){
        return res.status(404).json({
            success: false,
            message: "Student not found."
        });
    }

    res.status(200).json({
        success: true,
        data: student
    });
});

// POST: Add a new student
router.post("/", (req, res) => {        // This receives information from the user, validates it and adds it to the student array.
    const error = validateStudent(req.body);

    if (error) {
        return req.status(400).json({
            success: false,
            message: error
        });
    }

    const email = req.body.email.trim();

    const emailExists = students.some(student => student.email.toLowerCase() === email.toLowerCase());

    if (emailExists) {
        return res.status(409).json({
            success: false,
            message: "Email already exists."
        });
    }

    const newStudent = {
        id:generatedId(),
        name: req.body.name.trim(),
        email: email,
        course: req.body.course.trim(),
        level: Number(req.body.level)
    };

    students.push(newStudent);

    res.status(201).json({
        success: true,
        message: "Student added successfully.",
        data: newStudent
    });
});

// Put: Update an existing student
router.put("/:id", (req, res) => {      // This identifies a student using ID and replaces the student's existing information with the new information.
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0){
        return res.status(400).json({
            success: false,
            message: "Invalid student ID."
        });
    }


    const studentIndex = students.findIndex(student => student.id === id);

    if (studentIndex === -1) {
        return res.status(400).json({
            success: false,
            message: "Student not found."
        });
    }

    const error = validateStudent(req.body);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error
        });
    }

    const email= req.body.email.trim();

    const emailExists = students.some(student => student.id !== id && student.email.toLowerCase() === email.toLowerCase());

    if (emailExists){
        return res.status(409).json({
            success: false,
            message: "Email already exists"
        });
    }

    students[studentIndex] = {
        id: id,
        name: req.body.name.trim(),
        email: email,
        course: req.body.course.trim(),
        level: Number(req.body.level)
    };

    res.status(200).json({
        success: true,
        message: "Student updated successfully.",
        data: students[studentIndex]
    });
});

// DELETE: Remove a student
router.delete("/:id", (req, res) => {       // This identifies the student and removes the record from the array.
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid Student ID."
        });
    }

    const studentIndex = students.findIndex( student => student.id === id);

    if (studentIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Student not found."
        });
    }

    const deletedStudent = students.splice(studentIndex, 1)[0];

    res.status(200).json({
        success: true,
        message: "Student deleted successfully.",
        data: deletedStudent
    });
});

module.exports = router;