// ==============================
// Mini To-Do List Script
// ==============================

// DOM Elements
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addTaskButton = document.getElementById("addTaskButton");
const clearCompletedButton = document.getElementById("clearCompletedButton");
const clearAllButton = document.getElementById("clearAllButton");
const importantCheckbox = document.getElementById("importantCheckbox");
const filterTasks = document.getElementById("filterTasks");

// Load tasks from localStorage or initialize empty array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ==============================
// Function: Save tasks to localStorage
// ==============================
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ==============================
// Function: Add new task
// ==============================
function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    alert("Please enter a task.");
    return;
  }

  const task = {
    text: text,
    completed: false,
    important: importantCheckbox.checked,
    date: new Date().toLocaleString()
  };

  tasks.push(task);
  saveTasks();
  renderTasks();
  taskInput.value = "";
  importantCheckbox.checked = false;
}

// ==============================
// Function: Render tasks
// ==============================
function renderTasks() {
  taskList.innerHTML = "";

  // Filter tasks
  let filteredTasks = tasks;
  const filterValue = filterTasks.value;
  if (filterValue === "completed") {
    filteredTasks = tasks.filter(task => task.completed);
  } else if (filterValue === "incomplete") {
    filteredTasks = tasks.filter(task => !task.completed);
  } else if (filterValue === "important") {
    filteredTasks = tasks.filter(task => task.important);
  }

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    // Task Text
    const taskText = document.createElement("span");
    taskText.textContent = task.text;
    if (task.completed) taskText.classList.add("completed");
    if (task.important) taskText.classList.add("important");
    li.appendChild(taskText);

    // Task Date
    const taskDate = document.createElement("span");
    taskDate.textContent = task.date;
    taskDate.className = "task-date";
    li.appendChild(taskDate);

    // Toggle completed on click
    li.addEventListener("click", () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    });

    taskList.appendChild(li);
  });
}

// ==============================
// Function: Clear completed tasks
// ==============================
clearCompletedButton.addEventListener("click", () => {
  tasks = tasks.filter(task => !task.completed);
  saveTasks();
  renderTasks();
});

// ==============================
// Function: Clear all tasks
// ==============================
clearAllButton.addEventListener("click", () => {
  tasks = [];
  saveTasks();
  renderTasks();
});

// ==============================
// Event Listeners
// ==============================
addTaskButton.addEventListener("click", addTask);
filterTasks.addEventListener("change", renderTasks);

// ==============================
// Initial render
// ==============================
renderTasks();
