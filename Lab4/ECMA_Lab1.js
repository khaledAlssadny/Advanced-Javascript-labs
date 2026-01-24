// TASK 1: Array Operations

let numbers = [85, 23, 67, 12, 91, 45, 78, 34, 56, 29, 73, 18, 62, 41, 95];

console.log("Original array:", numbers);

let ascending = [...numbers].sort((a, b) => a - b);
console.log("Ascending order:", ascending);

let descending = [...numbers].sort((a, b) => b - a);
console.log("Descending order:", descending);

let greaterThan50 = numbers.filter((num) => num > 50);
console.log("Numbers greater than 50:", greaterThan50);

let maxNumber = Math.max(...numbers);
let minNumber = Math.min(...numbers);
console.log("Maximum number:", maxNumber);
console.log("Minimum number:", minNumber);

console.log("\n&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&\n");

// TASK 2: Calculate Function with Rest Operator

let calculate = (operator, ...numbers) => {
  let result;

  switch (operator) {
    case "sum":
    case "+":
      result = numbers.reduce((acc, num) => acc + num, 0);
      break;
    case "subtract":
    case "-":
      result = numbers.reduce((acc, num) => acc - num);
      break;
    case "multiply":
    case "*":
      result = numbers.reduce((acc, num) => acc * num, 1);
      break;
    case "divide":
    case "/":
      result = numbers.reduce((acc, num) => acc / num);
      break;
    default:
      result = "Invalid operator";
  }

  console.log(
    `Result of ${operator} operation for ${numbers.join(",")} is ${result}`,
  );
  return result;
};

calculate("sum", 3, 1, 6, 3);
calculate("+", 10, 20, 30);
calculate("multiply", 2, 3, 4, 5);

console.log("\n&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&\\n");


// TASK 3: Project Object


let projectId = "PRJ-2025-001";
let projectName = "E-Commerce Website";
let duration = 6;

const project = {
  projectId,
  projectName,
  duration,
  printData() {
    console.log(`Project ID: ${this.projectId}`);
    console.log(`Project Name: ${this.projectName}`);
    console.log(`Duration: ${this.duration} months`);
  },
};

console.log("Project Object:", project);
console.log("\nCalling printData():");
project.printData();

