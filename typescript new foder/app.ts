// Primitive types
let coachingName: string = "SMIT Coaching Center";
let totalStudents: number = 50;
let isOpen: boolean = true;

// Interface
interface Student {
    id: number;
    name: string;
    course: string;
}

// Array of objects
let students: Student[] = [
    { id: 1, name: "Nadir", course: "TypeScript" },
    { id: 2, name: "Ali", course: "JavaScript" }
];

// Function
function showStudents(list: Student[]): void {
    list.forEach((student) => {
        console.log(student.name + " - " + student.course);
    });
}

showStudents(students);