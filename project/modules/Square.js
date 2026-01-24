// Square.js
import Rectangle from "./Rectangle.js";

class Square extends Rectangle {
  #side = 0;

  // Static property to count Square instances
  static count = 0;

  constructor(color, side) {
    super(color, side, side);
    this.Side = side;
    Square.count++;
  }

  // Getter and Setter for side with validation
  set Side(value) {
    if (value <= 0) {
      console.log(" Validation Error: Side must be greater than zero!");
      return;
    }
    this.#side = value;
    this.Width = value;
    this.Height = value;
  }

  get Side() {
    return this.#side;
  }

  // Override CalcArea
  CalcArea() {
    return this.#side * this.#side;
  }

  // Override CalcPerimeter
  CalcPerimeter() {
    return 4 * this.#side;
  }

  // Override PrintColor
  PrintColor() {
    console.log(`Square Color: ${this.Color}`);
  }

  // Override toString
  toString() {
    return `Square - Color: ${this.Color}, Area: ${this.CalcArea()}, Perimeter: ${this.CalcPerimeter()}`;
  }

  // Static method to get count
  static getCount() {
    return Square.count;
  }
}

export default Square;
