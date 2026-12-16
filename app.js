const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const API_URL = "http://127.0.0";

function renderTask(title) {
  const li = document.createElement("li");
  li.textContent = title;
  list.appendChild(li);
}

async function loadTasks() {
  const response = await fetch(API_URL);
  const tasks = await response.json();
  tasks.forEach((task) => renderTask(task.title));
}

async function addTask() {
  const title = input.value.trim();
  if (!title) return;

  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });

  if (response.ok) {
    renderTask(title);
    input.value = "";
  }
}

addBtn.addEventListener("click", addTask);
loadTasks();
