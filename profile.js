// profile.js - my profile card: stores facts about me in variables and prints them

// Facts that do not change -> const
const firstName = "Giorgi";
const lastName = "Kvakhajelidze";
const city = "Tbilisi";
const profession = "Auditor";
const courseName = "Front-End Development at 10x";

// Facts that can change -> let
let lecturesDone = 1;
let isLearningJavaScript = true;
let favoriteTool = "Excel";

// Later in the course some facts change
lecturesDone = lecturesDone + 1;
favoriteTool = "VS Code";

// Profile card (template literals)
console.log(`=== Profile card ===`);
console.log(`Name: ${firstName} ${lastName}`);
console.log(`City: ${city}`);
console.log(`Profession: ${profession}`);
console.log(`Course: ${courseName}`);
console.log(`Lectures done: ${lecturesDone}`);
console.log(`Learning JavaScript: ${isLearningJavaScript}`);
console.log(`Favorite tool: ${favoriteTool}`);

// Types of three variables
console.log(`--- types ---`);
console.log(`firstName: ${typeof firstName}`);
console.log(`lecturesDone: ${typeof lecturesDone}`);
console.log(`isLearningJavaScript: ${typeof isLearningJavaScript}`);
