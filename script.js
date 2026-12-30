const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filters button");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        if (currentFilter === "active" && task.completed) {
            return;
        }

        if (currentFilter === "completed" && !task.completed) {
            return;
        }

        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.dataset.action = "toggle";

        const text = document.createElement("span");
        text.textContent = task.text;

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.dataset.action = "edit";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.dataset.action = "delete";

        li.dataset.index = index;

        li.append(checkbox, text, editBtn, deleteBtn);

        taskList.appendChild(li);
    });

    filterButtons.forEach(button => {
        button.classList.toggle(
            "active-filter",
            button.dataset.filter === currentFilter
        );
    });
}

// Add task
function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
    renderTasks();
}

// Add button event
addBtn.addEventListener("click", addTask);

// Enter key event
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Delegated event handling
taskList.addEventListener("click", function(event) {

    const action = event.target.dataset.action;

    if (!action) return;

    const li = event.target.closest("li");
    const index = Number(li.dataset.index);

    if (action === "toggle") {
        tasks[index].completed = event.target.checked;
    }

    if (action === "delete") {
        tasks.splice(index, 1);
    }

    if (action === "edit") {

        const updatedText = prompt(
            "Edit your task:",
            tasks[index].text
        );

        if (updatedText !== null && updatedText.trim() !== "") {
            tasks[index].text = updatedText.trim();
        }
    }

    saveTasks();
    renderTasks();
});

// Filtering
filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        renderTasks();
    });
});

// Initial display
renderTasks();