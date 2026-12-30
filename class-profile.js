//declaring an array of cities
const cities = ["Herat", "Kabul", "Qandahar"];
const className = "javascript class";
const numberOfStudents = 25;
const isOnline = true;
// declaring variables with let  which we can reasign it
let student1 = "maryam";
let student2 = "Ali";
let age = 22;
//declaring varibles with const which  we can't reasign it
const teacher = "Mr.mohammadi";
// logging type of cities and student
console.log(typeof student1); // the student type of is string
console.log(typeof cities); // the cities type is array(also object)
console.log(typeof isOnline);
console.log(typeof numberOfStudents);
console.log(`
  --------- CLASS PROFILE ---------
className: ${className},
Teacher: ${teacher},
Number of students: ${numberOfStudents},
Student: ${student1},
Age of student: ${age},
Cities: ${cities.join(",")},
Online: ${isOnline}
  `);
