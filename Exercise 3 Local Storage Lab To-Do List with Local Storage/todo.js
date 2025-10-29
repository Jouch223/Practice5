// Load tasks from Local Storage when the page loads
window.onload = function() {
  loadTasks();
};

// Function to add a new task
function addTask() {
  const input = document.getElementById("taskInput");
  const task = input.value.trim();

  // Ensure input is not empty
  if (task === "") {
    alert("Please enter a task!");
    return;
  }

  // Create new list item
  const li = document.createElement("li");
  li.textContent = task;

  // Add delete button for the task
  const btn = document.createElement("button");
  btn.textContent = "Delete";
  btn.onclick = function() {
    li.remove();
    saveTasks();
  };

  li.appendChild(btn);
  document.getElementById("taskList").appendChild(li);

  // Clear input field
  input.value = "";

  // Save updated list to Local Storage
  saveTasks();
}

// Function to save current task list to Local Storage
function saveTasks() {
  const tasks = [];
  const listItems = document.querySelectorAll("#taskList li");
  
  // Extract text content from each list item
  listItems.forEach(item => {
    tasks.push(item.firstChild.textContent);
  });

  // Store tasks as JSON string
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Function to load tasks from Local Storage
function loadTasks() {
  const storedTasks = JSON.parse(localStorage.getItem("tasks"));

  if (storedTasks) {
    storedTasks.forEach(task => {
      const li = document.createElement("li");
      li.textContent = task;

      // Add delete button
      const btn = document.createElement("button");
      btn.textContent = "Delete";
      btn.onclick = function() {
        li.remove();
        saveTasks();
      };

      li.appendChild(btn);
      document.getElementById("taskList").appendChild(li);
    });
  }
}
