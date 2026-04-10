"use strict";
// Primitive types
let coachingName = "SMIT Coaching Center";
let totalStudents = 50;
let isOpen = true;
// Array of objects
let students = [
    { id: 1, name: "Nadir", course: "TypeScript" },
    { id: 2, name: "Ali", course: "JavaScript" }
];
// Function
function showStudents(list) {
    list.forEach((student) => {
        console.log(student.name + " - " + student.course);
    });
}
showStudents(students);
