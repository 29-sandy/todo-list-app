let taskList = document.getElementById("taskList");
let taskInput = document.getElementById("taskInput");

// Load saved tasks
window.onload = function () {
    let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    savedTasks.forEach(task => createTask(task.text, task.completed));
};

function addTask() {
    if (taskInput.value === "") {
        alert("Please enter a task");
        return;
    }

    createTask(taskInput.value, false);
    saveTasks();
    taskInput.value = "";
}

function createTask(text, completed) {
    let li = document.createElement("li");
    li.innerHTML = `
        <span>${text}</span>
        <div>
            <button onclick="completeTask(this)">✔</button>
            <button onclick="deleteTask(this)">❌</button>
        </div>
    `;

    if (completed) li.classList.add("completed");
    taskList.appendChild(li);
}

function completeTask(btn) {
    btn.parentElement.parentElement.classList.toggle("completed");
    saveTasks();
}

function deleteTask(btn) {
    btn.parentElement.parentElement.remove();
    saveTasks();
}

function saveTasks() {
    let tasks = [];
    document.querySelectorAll("li").forEach(li => {
        tasks.push({
            text: li.querySelector("span").innerText,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}