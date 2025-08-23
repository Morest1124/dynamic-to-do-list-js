document.addEventListener("DOMContentLoaded", (event) => {
  const addButton = document.getElementById("Add Task");
  const taskInput = document.getElementById("task-input");
  const taskList = document.getElementById("task-list");

  if (!addButton || !taskInput || !taskList) {
    console.error("One or more required elements not found");
    return;
  }

  const addTask = () => {
    const taskText = taskInput.value.trim();
    if (taskText !== "") {
      const taskItem = document.createElement("li");
      taskItem.textContent = taskText;
      const removeButton = document.createElement("button");
      removeButton.textContent = "Remove";
      removeButton.className = "remove-btn";
      removeButton.onclick = () => {
        taskList.removeChild(taskItem);
      };
      taskItem.appendChild(removeButton);
      taskList.appendChild(taskItem);
      taskInput.value = "";
    } else {
      alert("Please enter a task!");
    }
  };

  addButton.addEventListener("click", addTask);
  taskInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
      addTask();
    }
  });
});
