/*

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
*/

const userProfiles = {
  // Will store users like:
  // khaled: { age: 25, address: { street: "...", city: "..." } }
  // ahmed: { age: 30, address: { street: "...", city: "..." } }
};

// Object 2: User Profile Operations
const userProfileOperations = {
  // Add a new user
  addUser(name, age, street, city) {
    if (userProfiles[name]) {
      console.log(`User ${name} already exists!`);
      return false;
    }

    userProfiles[name] = {
      age: age,
      address: {
        street: street,
        city: city,
      },
      getFullAddress() {
        return `${this.address.street}, ${this.address.city}`;
      },
    };

    console.log(`User ${name} added successfully!`);
    return true;
  },

  // Remove a user
  removeUser(name) {
    if (userProfiles[name]) {
      delete userProfiles[name];
      console.log(` User ${name} removed successfully!`);
      return true;
    } else {
      console.log(` User ${name} not found!`);
      return false;
    }
  },

  // Edit a user
  editUser(name, newAge, newStreet, newCity) {
    if (userProfiles[name]) {
      if (newAge) userProfiles[name].age = newAge;
      if (newStreet) userProfiles[name].address.street = newStreet;
      if (newCity) userProfiles[name].address.city = newCity;
      console.log(` User ${name} updated successfully!`);
      return true;
    } else {
      console.log(` User ${name} not found!`);
      return false;
    }
  },

  // List all users
  listUsers() {
    console.log("\n ** list All Users **");
    const userNames = Object.keys(userProfiles);

    if (userNames.length === 0) {
      console.log("No users found.");
      return;
    }

    userNames.forEach((name) => {
      const user = userProfiles[name];
      console.log(
        `Name: ${name}, Age: ${user.age}, Address: ${user.getFullAddress()}`
      );
    });
  },

  // Find a specific user
  findUser(name) {
    return userProfiles[name] || null;
  },

  // Get user's full address
  getUserAddress(name) {
    if (userProfiles[name]) {
      return userProfiles[name].getFullAddress();
    }
    return "User not found";
  },
};

userProfileOperations.addUser("khaled", 25, "10 Tahrir St", "Cairo");
userProfileOperations.addUser("ahmed", 30, "5 Nile Ave", "Giza");
userProfileOperations.addUser("sara", 24, "15 Alex Rd", "Alexandria");

userProfileOperations.listUsers();

userProfileOperations.editUser("khaled", 26, null, "New Cairo");

userProfileOperations.removeUser("ahmed");

userProfileOperations.listUsers();

// print to see the structure
console.log("\n ** UserProfiles Object **");
console.log(userProfiles);
