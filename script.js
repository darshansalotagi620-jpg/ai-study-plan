let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];
let currentFilter = "All";

function saveTasks() {
  localStorage.setItem("studyTasks", JSON.stringify(tasks));
}

function addTask() {
  const subject = document.getElementById("subject").value.trim();
  const task = document.getElementById("task").value.trim();
  const deadline = document.getElementById("deadline").value;
  const priority = document.getElementById("priority").value;

  if (!subject || !task || !deadline || !priority) {
    alert("Please fill all fields!");
    return;
  }

  const newTask = {
    id: Date.now(),
    subject,
    task,
    deadline,
    priority,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  document.getElementById("subject").value = "";
  document.getElementById("task").value = "";
  document.getElementById("deadline").value = "";
  document.getElementById("priority").value = "";
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  let filteredTasks = tasks;

  if (currentFilter === "Pending") {
    filteredTasks = tasks.filter(t => !t.completed);
  } else if (currentFilter === "Completed") {
    filteredTasks = tasks.filter(t => t.completed);
  }

  if (filteredTasks.length === 0) {
    taskList.innerHTML = "<p style='text-align:center;'>No tasks found.</p>";
    return;
  }

  filteredTasks.forEach(task => {
    const card = document.createElement("div");
    card.className = `task-card ${task.completed ? "completed" : ""}`;

    card.innerHTML = `
      <h3>${task.subject}</h3>
      <p><strong>Task:</strong> ${task.task}</p>
      <p><strong>Deadline:</strong> ${task.deadline}</p>
      <p><strong>Priority:</strong> <span class="${task.priority.toLowerCase()}">${task.priority}</span></p>
      <p><strong>Status:</strong> ${task.completed ? "Completed" : "Pending"}</p>

      <div class="task-actions">
        <button class="complete-btn" onclick="toggleComplete(${task.id})">
          ${task.completed ? "Undo" : "Complete"}
        </button>
        <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;

    taskList.appendChild(card);
  });
}

function toggleComplete(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

function filterTasks(filter) {
  currentFilter = filter;
  renderTasks();
}

renderTasks();