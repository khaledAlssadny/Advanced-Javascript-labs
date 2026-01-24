// Circle.js
import Shape from "./Shape.js";

class Circle extends Shape {
  #radius = 0;
  #x = 0;
  #y = 0;

  constructor(color, radius, x = 0, y = 0) {
    super(color);
    this.Radius = radius;
    this.X = x;
    this.Y = y;
  }

  // Getter and Setter for radius
  set Radius(value) {
    if (value <= 0) {
      console.log(" Validation Error: Radius must be greater than zero!");
      return;
    }
    this.#radius = value;
  }

  get Radius() {
    return this.#radius;
  }

  // Getter and Setter for x
  set X(value) {
    this.#x = value;
  }

  get X() {
    return this.#x;
  }

  // Getter and Setter for y
  set Y(value) {
    this.#y = value;
  }

  get Y() {
    return this.#y;
  }

  // Override CalcArea
  CalcArea() {
    return Math.PI * this.#radius * this.#radius;
  }

  // Override CalcPerimeter
  CalcPerimeter() {
    return 2 * Math.PI * this.#radius;
  }

  // Override PrintColor
  PrintColor() {
    console.log(`Circle Color: ${this.Color}`);
  }

  // Override toString
  toString() {
    return `Circle - Color: ${this.Color}, Radius: ${this.#radius}, Center: (${this.#x}, ${this.#y}), Area: ${this.CalcArea().toFixed(2)}, Perimeter: ${this.CalcPerimeter().toFixed(2)}`;
  }
}

export default Circle;
