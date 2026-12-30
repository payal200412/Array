alert("javaScript Connected")
let tasks = [];

function addTask() {

    let input = document.getElementById("taskInput");

    let task = input.value;

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push(task);

    input.value = "";

    displayTasks();
}

function displayTasks() {

    let list = document.getElementById("taskList");

    list.innerHTML = "";

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");

        li.innerText = task;

        let btn = document.createElement("button");

        btn.innerText = "Delete";

        btn.className = "deleteBtn";

        btn.onclick = function() {
            tasks.splice(index, 1);
            displayTasks();
        };

        li.appendChild(btn);

        list.appendChild(li);

    });
}

function clearAll() {

    tasks = [];

    displayTasks();

}