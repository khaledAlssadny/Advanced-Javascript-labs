// Shape.js - Base Abstract Class
class Shape {
  #color = "";

  constructor(color) {
    // Prevent direct instantiation of Shape (Abstract class)
    if (this.constructor.name === "Shape") {
      throw new Error(
        "Shape is an abstract class and cannot be instantiated directly",
      );
    }
    this.Color = color;
  }

  // Getter and Setter for color
  set Color(value) {
    this.#color = value;
  }

  get Color() {
    return this.#color;
  }

  // PrintColor method
  PrintColor() {
    console.log(`Shape Color: ${this.#color}`);
  }

  // CalcArea method - returns 0 in base class
  CalcArea() {
    return 0;
  }

  // CalcPerimeter method - returns 0 in base class
  CalcPerimeter() {
    return 0;
  }

  // toString method
  toString() {
    return `Shape with color: ${this.#color}`;
  }
}

export default Shape;
