
// Get HTML Elements
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const addButton = document.getElementById("add-button");

const totalCount = document.getElementById("total-count");
const completedCount = document.getElementById("completed-count");
const pendingCount = document.getElementById("pending-count");

const searchInput = document.querySelector(".search-box input");

// Load tasks from Local Storage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let editingTaskId = null;


// Save Tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// Display Tasks
function displayTasks() {

    taskList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();

    const filteredTasks = tasks.filter(task =>
        task.name.toLowerCase().includes(searchText)
    );

    if (filteredTasks.length === 0) {
        taskList.innerHTML = `
            <div class="empty-message">
                <h3>${searchText ? "No matching tasks!" : "No tasks yet!"}</h3>
                <p>${searchText ? "Try another search." : "Add your first task to get started."}</p>
            </div>
        `;
    }

    filteredTasks.forEach(task => {

        const taskItem = document.createElement("div");
        taskItem.className = "task-item";

        if (task.completed) {
            taskItem.classList.add("completed");
        }

        // Task Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        // Task Name
        const taskName = document.createElement("span");
        taskName.className = "task-name";
        taskName.textContent = task.name;

        // Edit Button
        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {

            taskInput.value = task.name;
            editingTaskId = task.id;

            addButton.textContent = "Update Task";
            taskInput.focus();

        });

        // Delete Button
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {

            const confirmDelete = confirm("Are you sure you want to delete this task?");

if (!confirmDelete) {
    return;
}

tasks = tasks.filter(item => item.id !== task.id);
            if (editingTaskId === task.id) {
                editingTaskId = null;
                taskInput.value = "";
                addButton.textContent = "+ Add Task";
            }

            saveTasks();
            displayTasks();

        });

        // Add Elements to Task Item
        const taskActions = document.createElement("div");
        taskActions.className = "task-actions";

        taskActions.append(editButton, deleteButton);

        taskItem.append(checkbox, taskName, taskActions);

        taskList.appendChild(taskItem);

    });

    updateCounts();
}


// Update Task Counts
function updateCounts() {

    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    const pending = total - completed;

    totalCount.textContent = total;
    completedCount.textContent = completed;
    pendingCount.textContent = pending;

}


// Add and Edit Tasks
taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        return;
    }

    if (editingTaskId !== null) {

        const task = tasks.find(item => item.id === editingTaskId);

        if (task) {
            task.name = taskName;
        }

        editingTaskId = null;

        addButton.textContent = "+ Add Task";

    } else {

        const newTask = {
            id: Date.now(),
            name: taskName,
            completed: false
        };

        tasks.push(newTask);

    }

    saveTasks();

    taskForm.reset();

    displayTasks();

});


// Search Tasks
searchInput.addEventListener("input", displayTasks);


// Initial Display
displayTasks();
