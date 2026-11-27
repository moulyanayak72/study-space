
const form = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

const totalDisplay = document.getElementById("total");
const completedDisplay = document.getElementById("completed");
const percentageDisplay = document.getElementById("percentage");
const progressBar = document.getElementById("progress-bar");
const message = document.getElementById("message");

// Display today's date
const today = new Date();

document.getElementById("today").textContent =
  today.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });

let tasks = [];

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const taskName = taskInput.value.trim();

  if (taskName === "") {
    return;
  }

  tasks.push({
    name: taskName,
    completed: false
  });

  taskInput.value = "";

  displayTasks();
});

function displayTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function(task, index) {
    const li = document.createElement("li");

    if (task.completed) {
      li.classList.add("done");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    checkbox.addEventListener("change", function() {
      tasks[index].completed = checkbox.checked;
      displayTasks();
    });

    const span = document.createElement("span");
    span.textContent = task.name;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", function() {
      tasks.splice(index, 1);
      displayTasks();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);

    taskList.appendChild(li);
  });

  updateProgress();
}

function updateProgress() {
  const total = tasks.length;

  const completed = tasks.filter(function(task) {
    return task.completed;
  }).length;

  const percentage = total === 0
    ? 0
    : Math.round((completed / total) * 100);

  totalDisplay.textContent = total;
  completedDisplay.textContent = completed;
  percentageDisplay.textContent = percentage + "%";

  progressBar.style.width = percentage + "%";

  if (total > 0 && completed === total) {
    message.textContent = "Amazing! You completed everything today 🎉";
  } else {
    message.textContent = "You can do it, one task at a time 💜";
  }
}
