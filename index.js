// DOM Elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load saved tasks from localStorage
document.addEventListener("DOMContentLoaded", loadTasks);

// Add Task
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const now = new Date();
  const timestamp = now.toLocaleDateString() + " " + now.toLocaleTimeString();

  createTaskElement(taskText, false, timestamp);
  saveTask(taskText, timestamp);

  taskInput.value = "";
}

// Create task element
function createTaskElement(taskText, completed = false, timestamp = "") {
  const li = document.createElement("li");
  if (completed) li.classList.add("completed");

  li.innerHTML = `
    <div class="task-text">
      <span class="main-text">${taskText}</span>
      <small class="timestamp">🕒 ${timestamp}</small>
    </div>
    <div class="task-btns">
      <button class="done">✔</button>
      <button class="delete">✖</button>
    </div>
  `;

  // Done button
  li.querySelector(".done").addEventListener("click", () => {
    li.classList.toggle("completed");
    updateLocalStorage();
  });

  // Delete button
  li.querySelector(".delete").addEventListener("click", () => {
    li.remove();
    updateLocalStorage();
  });

  taskList.appendChild(li);
}

// Save task to localStorage
function saveTask(taskText, timestamp) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text: taskText, completed: false, time: timestamp });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((task) => {
    createTaskElement(task.text, task.completed, task.time);
  });
}

// Update localStorage
function updateLocalStorage() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach((li) => {
    tasks.push({
      text: li.querySelector(".main-text").textContent,
      completed: li.classList.contains("completed"),
      time: li.querySelector(".timestamp").textContent.replace("🕒 ", ""),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
