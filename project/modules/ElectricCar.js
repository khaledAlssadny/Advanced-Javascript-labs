// ElectricCar.js
import Car from "./Car.js";

class ElectricCar extends Car {
  #charge = 0;

  constructor(name, speed, charge) {
    super(name, speed);
    this.Charge = charge;
  }

  // Getter and Setter for charge
  set Charge(value) {
    if (value < 0 || value > 100) {
      console.log(" Charge must be between 0 and 100%");
      return;
    }
    this.#charge = value;
  }

  get Charge() {
    return this.#charge;
  }

  // chargeBattery method
  chargeBattery(chargeTo) {
    this.Charge = chargeTo;
    console.log(`${this.Name} charged to ${this.#charge}%`);
  }

  // Override accelerate method - increases speed by 20, decreases charge by 1%
  accelerate() {
    this.Speed += 20;
    this.#charge -= 1;
    console.log(
      `${this.Name} going at ${this.Speed} km/h, with a charge of ${this.#charge}%`,
    );
  }

  // toString method
  toString() {
    return `${this.Name} - Speed: ${this.Speed} km/h, Charge: ${this.#charge}%, Serial: ${this.Serial}`;
  }
}

export default ElectricCar;
