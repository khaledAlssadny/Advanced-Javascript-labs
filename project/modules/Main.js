// main.js - Main Module
import Rectangle from "./Rectangle.js";
import Square from "./Square.js";
import Circle from "./Circle.js";
import Car from "./Car.js";
import ElectricCar from "./ElectricCar.js";

console.log("ES6 CLASSES AND MODULES LAB");

// PART ONE: SHAPES

console.log("PART ONE: SHAPES");
console.log("================\n");

// Create array of shapes
let shapes = [];

// Create rectangles
let rect1 = new Rectangle("blue", 10, 5);
let rect2 = new Rectangle("green", 8, 6);
let rect3 = new Rectangle("purple", 12, 3);

// Create squares
let square1 = new Square("red", 7);
let square2 = new Square("yellow", 4);
let square3 = new Square("orange", 5);

// Create circles
let circle1 = new Circle("pink", 5, 10, 20);
let circle2 = new Circle("cyan", 8, 15, 25);

// Add to shapes array
shapes.push(rect1, rect2, rect3, square1, square2, square3, circle1, circle2);

// Display all shapes and their areas
console.log("All Shapes:");
console.log("-----------");
shapes.forEach((shape, index) => {
  console.log(`${index + 1}. ${shape.toString()}`);
});

console.log("\n--- Areas Only ---");
shapes.forEach((shape) => {
  console.log(
    `${shape.constructor.name}: Area = ${shape.CalcArea().toFixed(2)}`,
  );
});

console.log("\n--- PrintColor for each shape ---");
shapes.forEach((shape) => {
  shape.PrintColor();
});

// Display static counts
console.log("\n--- Static Counts ---");
console.log(`Total Rectangles created: ${Rectangle.getCount()}`);
console.log(`Total Squares created: ${Square.getCount()}`);

// Test validation
console.log("\n--- Testing Validation ---");
let invalidRect = new Rectangle("black", -5, 10); // Will show validation error

console.log("\n========================================\n");

// PART TWO: CARS

console.log("PART TWO: CARS");
console.log("==============\n");

// Create cars with given data
let car1 = new Car("BMW", 120);
let car2 = new Car("Mercedes", 95);

// Display car info
car1.displayCarInfo();
car2.displayCarInfo();

console.log("\n--- Testing BMW ---");
car1.accelerate();
car1.accelerate();
car1.brake();
car1.accelerate();
car1.brake();

console.log("\n--- Testing Mercedes ---");
car2.accelerate();
car2.brake();
car2.brake();
car2.accelerate();
car2.accelerate();

// Display static info
console.log("\n--- Car Static Info ---");
Car.displayInfo();

console.log("\n========================================\n");

// PART THREE: ELECTRIC CARS

console.log("PART THREE: ELECTRIC CARS");
console.log("=========================\n");

// Create electric car with given data
let tesla = new ElectricCar("Tesla", 120, 23);

console.log("Initial state:");
tesla.displayCarInfo();
console.log(tesla.toString());

console.log("\n--- Accelerating Tesla ---");
tesla.accelerate();
tesla.accelerate();
tesla.accelerate();

console.log("\n--- Braking Tesla ---");
tesla.brake();
tesla.brake();

console.log("\n--- Charging Battery to 90% ---");
tesla.chargeBattery(90); // Tesla charged to 90%

console.log("\n--- Accelerating after charging ---");
tesla.accelerate();
tesla.accelerate();
tesla.accelerate();

console.log("\n--- Final State ---");
console.log(tesla.toString());

console.log("\n--- Total Cars (including Electric) ---");
Car.displayInfo();
