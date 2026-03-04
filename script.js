let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
    const text = document.getElementById("taskInput").value.trim();
    const dueDate = document.getElementById("dueDate").value;
    const priority = document.getElementById("priority").value;

    if (!text) return alert("Enter task");

    tasks.push({
        id: Date.now(),
        text,
        dueDate,
        priority,
        completed: false
    });

    saveTasks();
    renderTasks();
    document.getElementById("taskInput").value = "";
}

function renderTasks() {
    const list = document.getElementById("taskList");
    const search = document.getElementById("searchInput").value.toLowerCase();
    const filter = document.getElementById("filter").value;

    list.innerHTML = "";

    tasks
        .filter(task =>
            task.text.toLowerCase().includes(search) &&
            (filter === "All" ||
             (filter === "Completed" && task.completed) ||
             (filter === "Pending" && !task.completed))
        )
        .forEach(task => {
            const li = document.createElement("li");
            li.className = `priority-${task.priority}`;
            if (task.completed) li.classList.add("completed");

            li.innerHTML = `
                <span onclick="toggleComplete(${task.id})">
                    ${task.text} 
                    <small>(${task.dueDate || "No date"})</small>
                </span>
                <div>
                    <button onclick="editTask(${task.id})">Edit</button>
                    <button onclick="deleteTask(${task.id})">Delete</button>
                </div>
            `;

            list.appendChild(li);
        });
}

function toggleComplete(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

function editTask(id) {
    const newText = prompt("Edit task:");
    if (!newText) return;

    tasks = tasks.map(task =>
        task.id === id ? { ...task, text: newText } : task
    );
    saveTasks();
    renderTasks();
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

renderTasks();