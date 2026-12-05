import { students, generateId } from "../data/studentData.js";

export function getStudents(req, res) {
    const { course } = req.query;
    if (course) {
        const filtered = students.filter(
            (student) => student.course.toLowerCase() === course.toLowerCase(),
        );
        return res.json(filtered);
    }

    return res.json(students);
}

export function getStudentsById(req, res) {
    const id = Number(req.params.id);
    const student = students.find((item) => item.id === id);
    if (!student) {
        return res.status(404).json({ message: "student not found" });
    }

    return res.json(student);
}

export function createStudent(req, res) {
    const { name, course } = req.body;
    if (!name || !course) {
        return res.status(400).json({ message: "name and course are required" });
    }
    const newStudent = {
        id: generateId(),
        name,
        course
    };
    students.push(newStudent);
    return res.status(201).json(newStudent);
}

export function updateStudent(req, res) {
    const id = Number(req.params.id);
    const { name, course } = req.body;
    const student = students.find((item) => item.id === id);
    if (!student) {
        return res.status(404).json({ message: "student not found" });
    }
    if (!name || !course) {
        return res.status(400).json({ message: "name and course are required" });
    }
    student.name = name;
    student.course = course;
    return res.json(student);
}
export function deleteStudent(req, res) {
    const id = Number(req.params.id);
    const index = students.findIndex((student) => student.id === id);
    if (index === -1) {
        return res.status(404).json({ message: "student not found" });
    }
    const removed = students.splice(index, 1)[0];
    return res.json({ message: "Student deleted", student: removed });
}