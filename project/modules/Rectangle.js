// Rectangle.js
import Shape from "./Shape.js";

class Rectangle extends Shape {
  #width = 0;
  #height = 0;

  // Static property to count Rectangle instances
  static count = 0;

  constructor(color, width, height) {
    super(color);
    this.Width = width;
    this.Height = height;
    Rectangle.count++;
  }

  // Getter and Setter for width with validation
  set Width(value) {
    if (value <= 0) {
      console.log("❌ Validation Error: Width must be greater than zero!");
      return;
    }
    this.#width = value;
  }

  get Width() {
    return this.#width;
  }

  // Getter and Setter for height with validation
  set Height(value) {
    if (value <= 0) {
      console.log(" Validation Error: Height must be greater than zero!");
      return;
    }
    this.#height = value;
  }

  get Height() {
    return this.#height;
  }

  // Override CalcArea
  CalcArea() {
    return this.#width * this.#height;
  }

  // Override CalcPerimeter
  CalcPerimeter() {
    return 2 * (this.#width + this.#height);
  }

  // Override PrintColor
  PrintColor() {
    console.log(`Rectangle Color: ${this.Color}`);
  }

  // Override toString
  toString() {
    return `Rectangle - Color: ${this.Color}, Area: ${this.CalcArea()}, Perimeter: ${this.CalcPerimeter()}`;
  }

  // Static method to get count
  static getCount() {
    return Rectangle.count;
  }
}

export default Rectangle;
