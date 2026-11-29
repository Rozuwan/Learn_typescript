"use strict";
const students = [
    {
        id: 1,
        name: "Aarav Sharma",
        age: 20,
        isEnrolled: true,
        email: "aarav.sharma@example.com",
    },
    {
        id: 2,
        name: "Sita Gurung",
        age: 22,
        isEnrolled: true,
    },
    {
        id: 3,
        name: "Rohan Thapa",
        age: 19,
        isEnrolled: false,
        email: "rohan.t@example.com",
    },
];
// All available student
students.forEach((student) => {
    console.log(`${student.name} - ${student.age} - ${student.isEnrolled}`);
});
// getting student name by id
const getStudentByid = (student, id) => {
    return student.find((student) => {
        return student.id === id;
    });
};
console.log(getStudentByid(students, 1)?.name);
// isEnrolled or not
const enrolledStudents = (student) => {
    return student.filter((student) => {
        return student.isEnrolled;
    });
};
enrolledStudents(students).forEach((student) => {
    console.log(student.name);
});
// adding new students
const addNewStudent = (student, newStudent) => {
    student.push(newStudent);
};
addNewStudent(students, {
    id: 4,
    name: "Maya Rai",
    age: 21,
    isEnrolled: true,
});
console.log(students);
