const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

// Task Count Update Function
function updateCount() {
    taskCount.textContent = taskList.children.length;
}

// Add Task
addBtn.addEventListener("click", function () {

    if (taskInput.value === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.textContent = taskInput.value;

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";

    // Complete Task
    completeBtn.onclick = function () {
        taskText.style.textDecoration = "line-through";
    };

    // Delete Task
    deleteBtn.onclick = function () {
        li.remove();
        updateCount();
    };

    li.appendChild(taskText);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";

    updateCount();
});

// Enter key se Add Task
taskInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addBtn.click();
    }
});
