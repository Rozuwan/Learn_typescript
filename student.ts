interface Student {
  id: number;
  name: string;
  age: number;
  isEnrolled: boolean;
  email?: string;
}

const students: Student[] = [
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
const getStudentByid = (
  student: Student[],
  id: number,
): Student | undefined => {
  return student.find((student: Student): boolean => {
    return student.id === id;
  });
};
console.log(getStudentByid(students,1)?.name);

// isEnrolled or not

const enrolledStudents =(student:Student[]):Student[]=>{
    return student.filter((student:Student):boolean=>{
        return student.isEnrolled
    })
}

enrolledStudents(students).forEach((student: Student): void => {
  console.log(student.name);
});


// adding new students

const addNewStudent=(student:Student[],newStudent:Student):void=>{
    student.push(newStudent)
}
addNewStudent(students, {
  id: 4,
  name: "Maya Rai",
  age: 21,
  isEnrolled: true,
});

console.log(students);
