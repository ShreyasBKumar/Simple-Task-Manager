// Find the HTML elements we need to use.
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

function showTasks() {

    taskList.innerHTML = "";

    emptyMessage.style.display = tasks.length === 0 ? "block" : "none";

    tasks.forEach(function (task, index) {
        const listItem = document.createElement("li");
        listItem.className = "task";

        if (task.completed) {
            listItem.classList.add("completed");
        }

        const taskText = document.createElement("span");
        taskText.className = "task-text";
        taskText.textContent = task.name;

        const buttons = document.createElement("div");
        buttons.className = "task-buttons";

        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Undo" : "Complete";
        completeButton.addEventListener("click", function () {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            showTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";
        deleteButton.addEventListener("click", function () {
            tasks.splice(index, 1);
            saveTasks();
            showTasks();
        });

        buttons.appendChild(completeButton);
        buttons.appendChild(deleteButton);
        listItem.appendChild(taskText);
        listItem.appendChild(buttons);

        taskList.appendChild(listItem);
    });
}

function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        return;
    }

    tasks.push({
        name: taskName,
        completed: false
    });

    saveTasks();
    showTasks();

    taskInput.value = "";
});
showTasks();