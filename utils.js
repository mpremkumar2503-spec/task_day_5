// Rest Parameter
export function calculateTotalMarks(...marks) {
  return marks.reduce((total, mark) => total + mark, 0);
}

// Default Parameter
export function welcomeUser(name = "Guest") {
  return `Welcome ${name}`;
}