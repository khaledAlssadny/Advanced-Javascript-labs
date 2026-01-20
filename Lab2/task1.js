// APPROACH 1: Using Object Literals and Object.create()

let Person = {
  ID: 1,
  Name: "Empty",
};

let Employee = Object.create(Person);

Object.defineProperty(Employee, "Salary", {
  set: function (value) {
    this._salary = value + value * 0.2;
  },
  get: function () {
    return this._salary;
  },
  enumerable: true,
  configurable: true,
});

let HREmployee = Object.create(Employee, {
  location: {
    value: "Cairo",
    writable: true,
    enumerable: true,
    configurable: true,
  },
});

// APPROACH 2: Using defineProperties for all properties

// Create Person Object using defineProperties
let Person2 = {};

Object.defineProperties(Person2, {
  ID: {
    value: 1,
    writable: true,
    enumerable: true,
    configurable: true,
  },
  Name: {
    value: "Empty",
    writable: true,
    enumerable: true,
    configurable: true,
  },
});

let Employee2 = Object.create(Person2);

Object.defineProperties(Employee2, {
  Salary: {
    set: function (value) {
      this._salary = value + value * 0.2;
    },
    get: function () {
      return this._salary;
    },
    enumerable: true,
    configurable: true,
  },
});

let HREmployee2 = Object.create(Employee2);

Object.defineProperties(HREmployee2, {
  location: {
    value: "Cairo",
    writable: true,
    enumerable: true,
    configurable: true,
  },
});
