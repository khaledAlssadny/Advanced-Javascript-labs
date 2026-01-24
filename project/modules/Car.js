// Car.js
class Car {
  #serial;
  #name = "";
  #speed = 0;

  // Static property to count Car instances
  static count = 0;

  constructor(name, speed) {
    this.#serial = this.generateSerial();
    this.Name = name;
    this.Speed = speed;
    Car.count++;
  }

  // Generate unique random serial number
  generateSerial() {
    return Math.floor(Math.random() * 1000000) + 100000;
  }

  // Getter for serial (read-only)
  get Serial() {
    return this.#serial;
  }

  // Getter and Setter for name
  set Name(value) {
    this.#name = value;
  }

  get Name() {
    return this.#name;
  }

  // Getter and Setter for speed
  set Speed(value) {
    this.#speed = value;
  }

  get Speed() {
    return this.#speed;
  }

  // Accelerate method - increases speed by 10
  accelerate() {
    this.#speed += 10;
    console.log(`${this.#name} is going at ${this.#speed} km/h`);
  }

  // Brake method - decreases speed by 5
  brake() {
    this.#speed -= 5;
    console.log(`${this.#name} is going at ${this.#speed} km/h`);
  }

  // Static method to display car info
  static displayInfo() {
    console.log(`Total number of cars created: ${Car.count}`);
  }

  // Display serial and count
  displayCarInfo() {
    console.log(
      `Car Serial: ${this.#serial}, Name: ${this.#name}, Total Cars: ${Car.count}`,
    );
  }
}

export default Car;
