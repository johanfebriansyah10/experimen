const todoList = document.getElementById("todo-list");
const addTaskBtn = document.getElementById("add-task-btn");
const todoInput = document.getElementById("todo-input");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
tasks.forEach((task) => renderTask(task));
addTaskBtn.addEventListener("click", () => {
    let textTask = todoInput.value.trim();
    let newTask = {
        id: Date.now(),
        text: textTask,
        completed: false
    };
    tasks.push(newTask);
    todoSave();
    renderTask(newTask)
    todoInput.value = "";
})

function renderTask(task) {
    const li = document.createElement("li");
    li.setAttribute("data-id", task.id);
    li.innerHTML = `
    <span>${task.text}</span>
    <button>Delete</button>`;
    console.log(task.text)

    li.addEventListener("click", (e) => {
        if (e.target.tagName === "BUTTON") return;
        task.completed = !task.completed
        li.classList.toggle("completed");
        todoSave();
    })

    li.querySelector("button").addEventListener("click", (e) => {
        e.stopPropagation();
        task = tasks.filter((t) => t.id !== task.id)
        li.remove();
        todoSave();
    })
    todoList.appendChild(li);
}

function todoSave() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}