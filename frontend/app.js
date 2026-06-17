const API_URL = "http://localhost:5000/api/tasks";

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

async function fetchTasks() {
  try {
    const response = await fetch(API_URL);
    const tasks = await response.json();

    taskList.innerHTML = "";

    if (tasks.length === 0) {
      taskList.innerHTML = "<p>No tasks available.</p>";
      return;
    }

    tasks.forEach(task => {
      const taskDiv = document.createElement("div");
      taskDiv.className = "task";

      taskDiv.innerHTML = `
        <h3 class="${task.completed ? "completed" : ""}">${task.title}</h3>
        <p>${task.description || "No description"}</p>
        <p><strong>Status:</strong> ${task.completed ? "Completed" : "Pending"}</p>
        <div class="actions">
          <button class="complete" onclick="toggleComplete(${task.id}, ${task.completed})">
            ${task.completed ? "Mark Pending" : "Mark Complete"}
          </button>
          <button class="delete" onclick="deleteTask(${task.id})">Delete</button>
        </div>
      `;

      taskList.appendChild(taskDiv);
    });
  } catch (error) {
    taskList.innerHTML = "<p>Backend not connected. Start the server first.</p>";
  }
}

taskForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title, description })
  });

  taskForm.reset();
  fetchTasks();
});

async function toggleComplete(id, currentStatus) {
  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ completed: !currentStatus })
  });

  fetchTasks();
}

async function deleteTask(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  fetchTasks();
}

fetchTasks();
