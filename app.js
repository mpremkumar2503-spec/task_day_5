import { students } from "./Student.js";
import { calculateTotalMarks, welcomeUser } from "./utils.js"
// Task 1: Array Destructuring
const [firstStudent, secondStudent] = students;

// Task 2: Object Destructuring
const { name, skills } = firstStudent;

// Task 3: Spread Operator
const updatedSkills = [...skills, "MongoDB"];

// Task 4: Template Literals
const message = `Hello ${name}, Your skills are ${updatedSkills.join(", ")}`;

// Task 5: Optional Chaining
const company1 = firstStudent.company?.name;

// Task 6: Nullish Coalescing
const company2 = secondStudent.company?.name ?? "Not Assigned";

// Task 7: Rest Parameter Function
const totalMarks = calculateTotalMarks(80, 90, 85, 95);

// Task 8: Default Parameter Function
const guestWelcome = welcomeUser();
const priyaWelcome = welcomeUser("Priya");

// Task 9: Enhanced Object Literal
const studentName = "Ravi";
const role = "MERN Developer";
const location = "Chennai";

const placement = {
  studentName,
  role,
  location
};

// Final Output
console.log("First Student :", firstStudent.name);
console.log("Updated Skills :", updatedSkills.join(" "));
console.log(message);
console.log("Company :", company1);
console.log("Company :", company2);
console.log("Total Marks :", totalMarks);
console.log(guestWelcome);
console.log(priyaWelcome);
console.log(placement);