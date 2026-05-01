let tasks = [];

function addTask() {
    const title = document.getElementById("taskTitle").value;
    const dueDate = document.getElementById("dueDate").value;
    const priority = document.getElementById("priority").value;
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value;

    if (title === "") {
        alert("Task title required");
        return;
    }

    tasks.push({
        id: Date.now(),
        title,
        dueDate,
        priority,
        category,
        description,
        completed: false
    });

    clearInputs();
    renderTasks();
}

function clearInputs() {
    document.getElementById("taskTitle").value = "";
    document.getElementById("dueDate").value = "";
    document.getElementById("priority").value = "Low";
    document.getElementById("category").value = "";
    document.getElementById("description").value = "";
}

function renderTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    const statusFilter = document.getElementById("filterStatus").value;
    const priorityFilter = document.getElementById("filterPriority").value;

    let filtered = tasks.filter(task => {
        if (statusFilter === "completed" && !task.completed) return false;
        if (statusFilter === "pending" && task.completed) return false;
        if (priorityFilter !== "all" && task.priority !== priorityFilter) return false;
        return true;
    });

    filtered.forEach(task => {
        const li = document.createElement("li");

        li.innerHTML = `
            <strong class="${task.completed ? 'completed' : ''}">
                ${task.title}
            </strong><br>
            Due: ${task.dueDate || "N/A"} |
            Priority: ${task.priority} |
            Category: ${task.category || "None"}<br>
            ${task.description || ""}

            <div class="task-actions">
                <button onclick="toggleComplete(${task.id})">
                    ${task.completed ? "Undo" : "Complete"}
                </button>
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
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);

    const newTitle = prompt("Edit title:", task.title);
    const newDesc = prompt("Edit description:", task.description);

    if (newTitle !== null) task.title = newTitle;
    if (newDesc !== null) task.description = newDesc;

    renderTasks();
}