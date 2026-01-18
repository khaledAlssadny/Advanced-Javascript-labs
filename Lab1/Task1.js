const todoList = {
  tasks: [],

  addTask(task) {
    this.tasks.push(task);
  },

  removeTask(task) {
    // Find the index of the task and remove it
    const index = this.tasks.indexOf(task);
    if (index > -1) {
      this.tasks.splice(index, 1);
    }
  },

  listTasks() {
    console.log("To-Do List:");
    this.tasks.forEach((task) => {
      console.log(task);
    });
  },
};

todoList.addTask("Buy groceries");
todoList.addTask("Study JavaScript");
todoList.listTasks();
todoList.removeTask("Buy groceries");
todoList.listTasks();
