// Shape Constructor Function (Base Abstract Class)
function Shape(color) {
  // Prevent direct instantiation of Shape
  if (this.constructor === Shape) {
    throw new Error(
      "Shape is an abstract class and cannot be instantiated directly",
    );
  }

  // Color property
  this.color = color;
}

// PrintColor method - prints the color to console
Shape.prototype.PrintColor = function () {
  console.log("Shape Color: " + this.color);
};

// CalcArea method - returns 0 in base class
Shape.prototype.CalcArea = function () {
  return 0;
};

// CalcPerimeter method - returns 0 in base class
Shape.prototype.CalcPerimeter = function () {
  return 0;
};

// Getter method for color
Shape.prototype.getColor = function () {
  return this.color;
};

// Setter method for color
Shape.prototype.setColor = function (color) {
  this.color = color;
};

//&--------------------------------------------------------------------
// Rectangle Constructor Function
function Rect(color, width, height) {
  // Call parent constructor
  Shape.call(this, color);

  // Rectangle-specific properties
  this.width = width;
  this.height = height;

  // Increment the count of Rect objects
  Rect.count++;
}

// Static property to count Rect instances
Rect.count = 0;

// Static method to get the count of Rect instances
Rect.getCount = function () {
  return Rect.count;
};

// Set up inheritance - Rect inherits from Shape
Rect.prototype = Object.create(Shape.prototype);
Rect.prototype.constructor = Rect;

// Override CalcArea method
Rect.prototype.CalcArea = function () {
  return this.width * this.height;
};

// Override CalcPerimeter method
Rect.prototype.CalcPerimeter = function () {
  return 2 * (this.width + this.height);
};

// Override PrintColor method
Rect.prototype.PrintColor = function () {
  console.log("Rectangle Color: " + this.color);
};

// toString method for Rect
Rect.prototype.toString = function () {
  return (
    "Rectangle - Color: " +
    this.color +
    ", Area: " +
    this.CalcArea() +
    ", Perimeter: " +
    this.CalcPerimeter()
  );
};

// Getter for width
Rect.prototype.getWidth = function () {
  return this.width;
};

// Setter for width
Rect.prototype.setWidth = function (width) {
  this.width = width;
};

// Getter for height
Rect.prototype.getHeight = function () {
  return this.height;
};

// Setter for height
Rect.prototype.setHeight = function (height) {
  this.height = height;
};

// Square Constructor Function
function Square(color, side) {
  // Call parent constructor (Rect) with side for both width and height
  Rect.call(this, color, side, side);

  // Square-specific property
  this.side = side;

  // Increment the count of Square objects
  Square.count++;
}

// Static property to count Square instances
Square.count = 0;

// Static method to get the count of Square instances
Square.getCount = function () {
  return Square.count;
};

// Set up inheritance - Square inherits from Rect
Square.prototype = Object.create(Rect.prototype);
Square.prototype.constructor = Square;

// Override CalcArea method
Square.prototype.CalcArea = function () {
  return this.side * this.side;
};

// Override CalcPerimeter method
Square.prototype.CalcPerimeter = function () {
  return 4 * this.side;
};

// Override PrintColor method
Square.prototype.PrintColor = function () {
  console.log("Square Color: " + this.color);
};

// toString method for Square
Square.prototype.toString = function () {
  return (
    "Square - Color: " +
    this.color +
    ", Area: " +
    this.CalcArea() +
    ", Perimeter: " +
    this.CalcPerimeter()
  );
};

// Getter for side
Square.prototype.getSide = function () {
  return this.side;
};

// Setter for side (updates width, height, and side)
Square.prototype.setSide = function (side) {
  this.side = side;
  this.width = side;
  this.height = side;
};
//&--------------------------------------------------------------------
// Create array of shape objects
let shapesArray = [
  new Rect("blue", 10, 5),
  new Rect("green", 8, 6),
  new Square("red", 7),
  new Square("yellow", 4),
  new Rect("purple", 12, 3),
  new Square("orange", 5),
];

// Display areas of all shapes
console.log("Areas of all shapes:");
console.log("===================");

/*
^it's a different ways to display with but the more straight forward chosen was foreach for simplicity
for (let i = 0; i < shapesArray.length; i++) {
  console.log(shapesArray[i].toString());
  console.log("Area: " + shapesArray[i].CalcArea());
  console.log("---");
}

// Alternative: Display only the areas
console.log("\nAreas only:");
console.log("===========");
for (let i = 0; i < shapesArray.length; i++) {
  let shapeType = shapesArray[i] instanceof Square ? "Square" : "Rectangle";
  console.log(
    shapeType +
      " (" +
      shapesArray[i].getColor() +
      "): " +
      shapesArray[i].CalcArea(),
  );
}
  */

// Or using forEach (more modern approach)
console.log("\nUsing forEach:");
console.log("==============");
shapesArray.forEach(function (shape) {
  console.log(shape.toString());
});

//&--------------------------------------------------------------------

// Car Constructor Function
function Car(name, speed) {
  this.name = name;
  this.speed = speed; // Current speed in km/h
}

// Accelerate method - increases speed by 10 km/h
Car.prototype.accelerate = function () {
  this.speed += 10;
  console.log(this.name + " is going at " + this.speed + " km/h");
};

// Brake method - decreases speed by 5 km/h
Car.prototype.brake = function () {
  this.speed -= 5;
  console.log(this.name + " is going at " + this.speed + " km/h");
};

// Create 2 car objects with the given data
let car1 = new Car("BMW", 120);
let car2 = new Car("Mercedes", 95);

// Experiment with car1 (BMW)
console.log("=== Testing BMW ===");
car1.accelerate(); // BMW is going at 130 km/h
car1.accelerate(); // BMW is going at 140 km/h
car1.brake(); // BMW is going at 135 km/h
car1.accelerate(); // BMW is going at 145 km/h
car1.brake(); // BMW is going at 140 km/h
car1.brake(); // BMW is going at 135 km/h

console.log("\n=== Testing Mercedes ===");
// Experiment with car2 (Mercedes)
car2.accelerate(); // Mercedes is going at 105 km/h
car2.brake(); // Mercedes is going at 100 km/h
car2.brake(); // Mercedes is going at 95 km/h
car2.accelerate(); // Mercedes is going at 105 km/h
car2.accelerate(); // Mercedes is going at 115 km/h
car2.accelerate(); // Mercedes is going at 125 km/h
car2.brake(); // Mercedes is going at 120 km/h

console.log("\n=== Final Speeds ===");
console.log(car1.name + " final speed: " + car1.speed + " km/h");
console.log(car2.name + " final speed: " + car2.speed + " km/h");

//&----------------------------------------------------------------------------
// EV Constructor Function (inherits from Car)
function EV(name, speed, charge) {
  // Call parent constructor
  Car.call(this, name, speed);

  // EV-specific property
  this.charge = charge; // Battery charge in %
}

// Set up inheritance - EV inherits from Car
EV.prototype = Object.create(Car.prototype);
EV.prototype.constructor = EV;

// chargeBattery method - sets battery charge to specified value
EV.prototype.chargeBattery = function (chargeTo) {
  this.charge = chargeTo;
  console.log(this.name + " charged to " + this.charge + "%");
};

// Override accelerate method - increases speed by 20 and decreases charge by 1%
EV.prototype.accelerate = function () {
  this.speed += 20;
  this.charge -= 1;
  console.log(
    this.name +
      " going at " +
      this.speed +
      " km/h, with a charge of " +
      this.charge +
      "%",
  );
};

// Note: brake method is inherited from Car prototype

// Create an electric car object with given data
let tesla = new EV("Tesla", 120, 23);

console.log("=== Testing Tesla Electric Car ===");
console.log(
  "Initial state: " +
    tesla.name +
    " at " +
    tesla.speed +
    " km/h, " +
    tesla.charge +
    "% charge\n",
);

// Experiment with accelerate
console.log("Accelerating:");
tesla.accelerate(); // Tesla going at 140 km/h, with a charge of 22%
tesla.accelerate(); // Tesla going at 160 km/h, with a charge of 21%
tesla.accelerate(); // Tesla going at 180 km/h, with a charge of 20%

console.log("\nBraking:");
// Experiment with brake (inherited from Car)
tesla.brake(); // Tesla is going at 175 km/h
tesla.brake(); // Tesla is going at 170 km/h

console.log("\nCharging battery:");
// Experiment with chargeBattery
tesla.chargeBattery(90); // Tesla charged to 90%

console.log("\nAccelerating after charging:");
tesla.accelerate(); // Tesla going at 190 km/h, with a charge of 89%
tesla.accelerate(); // Tesla going at 210 km/h, with a charge of 88%

console.log("\n=== Final State ===");
console.log(
  tesla.name +
    " is at " +
    tesla.speed +
    " km/h with " +
    tesla.charge +
    "% charge",
);
