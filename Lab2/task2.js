let EmpArray = [
  {
    name: "Ahmed",
    age: 25,
    department: "IT",
    _salary: 5000,
    set salary(value) {
      this._salary = value;
    },
    get salary() {
      return this._salary;
    },
    toString: function () {
      return `Name: ${this.name}, Age: ${this.age}, Department: ${this.department}, Salary: ${this.salary}`;
    },
  },
  {
    name: "Sara",
    age: 30,
    department: "HR",
    _salary: 4000,
    set salary(value) {
      this._salary = value;
    },
    get salary() {
      return this._salary;
    },
    toString: function () {
      return `Name: ${this.name}, Age: ${this.age}, Department: ${this.department}, Salary: ${this.salary}`;
    },
  },
  {
    name: "Mohamed",
    age: 28,
    department: "IT",
    _salary: 6000,
    set salary(value) {
      this._salary = value;
    },
    get salary() {
      return this._salary;
    },
    toString: function () {
      return `Name: ${this.name}, Age: ${this.age}, Department: ${this.department}, Salary: ${this.salary}`;
    },
  },
  {
    name: "Layla",
    age: 27,
    department: "Finance",
    _salary: 3500,
    set salary(value) {
      this._salary = value;
    },
    get salary() {
      return this._salary;
    },
    toString: function () {
      return `Name: ${this.name}, Age: ${this.age}, Department: ${this.department}, Salary: ${this.salary}`;
    },
  },
];

//1
function getEmployeeProperty(propertyName) {
  return function (emp) {
    return emp[propertyName];
  };
}
let getName = getEmployeeProperty("name");
console.log(getName(EmpArray[0])); // "Ahmed"

//2- Create a counter function that increases every time it's called

function createCounter() {
  let count = 0; // Private variable

  return function () {
    count++;
    console.log(count);
    return count;
  };
}

// Usage:
let counter = createCounter();
counter(); // 1
counter(); // 2
counter(); // 3
counter(); // 4

//Q3: Create a function that tracks how many times a button is clicked and changes body background
function createClickTracker() {
  let clickCount = 0;
  let colors = ["red", "blue", "green", "yellow", "purple", "orange"];

  return function () {
    clickCount++;
    console.log(`Button clicked ${clickCount} times`);

    // Change background color
    let colorIndex = clickCount % colors.length;
    document.body.style.backgroundColor = colors[colorIndex];
  };
}

// Usage (assuming you have a button in HTML):
let trackClick = createClickTracker();
document.querySelector("button").addEventListener("click", trackClick);

//Q4: Create a closure that adds a fixed number to any number
function createAdder(fixedNumber) {
  return function (num) {
    return fixedNumber + num;
  };
}

// Usage:
let add10 = createAdder(10);
console.log(add10(5)); // 15
console.log(add10(20)); // 30

let add100 = createAdder(100);
console.log(add100(5)); // 105

//Q5: Create a closure that keeps track of how many employees have been added

function createEmployeeTracker() {
  let employeeCount = 0;

  return function (emp) {
    employeeCount++;
    console.log(`Total employees added: ${employeeCount}`);
    console.log(`Added: ${emp.name}`);
    return employeeCount;
  };
}

// Usage:
let trackEmployee = createEmployeeTracker();
trackEmployee(EmpArray[0]); // Total: 1, Added: Ahmed
trackEmployee(EmpArray[1]); // Total: 2, Added: Sara
trackEmployee(EmpArray[2]); // Total: 3, Added: Mohamed

//Q6: Create a closure that takes a Bonus percentage and applies it to Emp Salary
function createBonusApplier(bonusPercentage) {
  return function (emp) {
    let bonus = emp.salary * (bonusPercentage / 100);
    emp.salary = emp.salary + bonus;
    console.log(
      `${emp.name} got ${bonusPercentage}% bonus. New salary: ${emp.salary}`,
    );
    return emp;
  };
}

// Usage:
let apply10PercentBonus = createBonusApplier(10);
apply10PercentBonus(EmpArray[0]); // Ahmed gets 10% bonus

let apply20PercentBonus = createBonusApplier(20);
apply20PercentBonus(EmpArray[1]); // Sara gets 20% bonus

//Q7: Create a closure that remembers a department name and returns a Greeting

function createDepartmentGreeting(deptName) {
  return function (emp) {
    return `Welcome ${emp.name} to the ${deptName} department!`;
  };
}

// Usage:
let greetIT = createDepartmentGreeting("IT");
console.log(greetIT(EmpArray[0])); // "Welcome Ahmed to the IT department!"

let greetHR = createDepartmentGreeting("HR");
console.log(greetHR(EmpArray[1])); // "Welcome Sara to the HR department!"

//Q8: Use map to get an array of employee names javascript;
let employeeNames = EmpArray.map(function (emp) {
  return emp.name;
});

console.log(employeeNames); // ["Ahmed", "Sara", "Mohamed", "Layla"]

// Or using arrow function:
let employeeNames2 = EmpArray.map((emp) => emp.name);

//Q9: Use filter to get only employees who earn more than 4500

let highEarners = EmpArray.filter(function (emp) {
  return emp.salary > 4500;
});

console.log(highEarners); // Ahmed (5000) and Mohamed (6000)

// Or using arrow function:
let highEarners2 = EmpArray.filter((emp) => emp.salary > 4500);

//Q10: Use reduce to calculate the total Salaries

let totalSalaries = EmpArray.reduce(function (total, emp) {
  return total + emp.salary;
}, 0);

console.log(totalSalaries); // 5000 + 4000 + 6000 + 3500 = 18500

// Or using arrow function:
let totalSalaries2 = EmpArray.reduce((total, emp) => total + emp.salary, 0);

//11: Create a pure function that increases an employee salary by 10%

function increaseSalaryPure(emp) {
  return {
    name: emp.name,
    age: emp.age,
    department: emp.department,
    _salary: emp._salary * 1.1,
    get salary() {
      return this._salary;
    },
    set salary(value) {
      this._salary = value;
    },
    toString: emp.toString,
  };
}

// Usage:
let newEmp = increaseSalaryPure(EmpArray[0]);
console.log(EmpArray[0].salary); // 5000

//Q12: Add a new employee to EmpArray immutably
let newEmployee = {
  name: "Fatma",
  age: 26,
  department: "Marketing",
  _salary: 4500,
  get salary() {
    return this._salary;
  },
  set salary(value) {
    this._salary = value;
  },
  toString: function () {
    return `Name: ${this.name}, Age: ${this.age}, Department: ${this.department}, Salary: ${this.salary}`;
  },
};

// Add immutably using spread operator:
let newEmpArray = [...EmpArray, newEmployee];

console.log(EmpArray.length); // 4 (original unchanged)
console.log(newEmpArray.length); // 5 (new array)
//Q13: Write a higher-order function applyBonus(fn)
function applyBonus(bonusFunction) {
  return function (empArray) {
    return empArray.map(bonusFunction);
  };
}

// Define different bonus strategies:
function bonus10Percent(emp) {
  let newEmp = { ...emp };
  newEmp._salary = emp._salary * 1.1;
  return newEmp;
}

function bonus20Percent(emp) {
  let newEmp = { ...emp };
  newEmp._salary = emp._salary * 1.2;
  return newEmp;
}

// Usage:
let apply10 = applyBonus(bonus10Percent);
let updatedEmps = apply10(EmpArray);

//Q14: Filter employees by department using a reusable curried function
function filterByDepartment(department) {
  return function (empArray) {
    return empArray.filter((emp) => emp.department === department);
  };
}

// Usage:
let getITEmployees = filterByDepartment("IT");
let itEmps = getITEmployees(EmpArray);
console.log(itEmps); // Ahmed and Mohamed

let getHREmployees = filterByDepartment("HR");
let hrEmps = getHREmployees(EmpArray);
console.log(hrEmps); // Sara

//Q15: Use map to update salaries (+5%) without modifying the original
let updatedSalaries = EmpArray.map(function (emp) {
  return {
    ...emp,
    _salary: emp._salary * 1.05,
  };
});

console.log(EmpArray[0].salary); // 5000 (original unchanged)
console.log(updatedSalaries[0].salary); // 5250 (new array)
