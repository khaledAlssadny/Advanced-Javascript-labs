// User Profile Factory Function
function createUserProfile(name, age, street, city) {
  return {
    name: name,
    age: age,
    address: {
      street: street,
      city: city,
    },

    getFullAddress() {
      return `${this.address.street}, ${this.address.city}`;
    },
  };
}

// User Manager Object to handles all operations
const userManager = {
  users: [],

  addUser(name, age, street, city) {
    const newUser = createUserProfile(name, age, street, city);
    this.users.push(newUser);
    console.log(`User ${name} added successfully!`);
  },

  removeUser(name) {
    const index = this.users.findIndex((user) => user.name === name);
    if (index > -1) {
      this.users.splice(index, 1);
      console.log(`User ${name} removed successfully!`);
    } else {
      console.log(`User ${name} not found!`);
    }
  },

  editUser(name, newAge, newStreet, newCity) {
    const user = this.users.find((user) => user.name === name);
    if (user) {
      if (newAge) user.age = newAge;
      if (newStreet) user.address.street = newStreet;
      if (newCity) user.address.city = newCity;
      console.log(`User ${name} updated successfully!`);
    } else {
      console.log(`User ${name} not found!`);
    }
  },

  listUsers() {
    console.log("** All Users **");
    this.users.forEach((user) => {
      console.log(
        `Name: ${user.name}, Age: ${
          user.age
        }, Address: ${user.getFullAddress()}`
      );
    });
  },

  findUser(name) {
    return this.users.find((user) => user.name === name);
  },
};

// Usage:
userManager.addUser("Ahmed", 25, "10 Tahrir St", "Cairo");
userManager.addUser("Khaled", 30, "5 Nile Ave", "Giza");
userManager.addUser("Sara", 24, "15 Alex Rd", "Alexandria");

userManager.listUsers();
userManager.editUser("Ahmed", 26);
userManager.removeUser("Khaled");
userManager.listUsers();
