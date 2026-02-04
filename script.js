const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function () {
    const taskText = input.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");
    li.textContent = taskText;

    // Mark as done on click
    li.addEventListener("click", function () {
        li.classList.toggle("done");
    });

    // Delete button
    const deleteBtn = document.createElement("span");
    deleteBtn.textContent = "❌";
    deleteBtn.className = "deleteBtn";
    deleteBtn.addEventListener("click", function (e) {
        e.stopPropagation(); // Prevent marking done
        li.remove();
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    input.value = "";
});
