let tasks = [];

document.querySelector("#add-task-btn").addEventListener("click", addTask);

function addTask() {
    const taskName = document.getElementById("taskName").value;
    const deadline = document.getElementById("deadline").value;
    const priority = document.getElementById("priority").value;
    let task = {
        name: taskName,
        deadline: deadline,
        priority: priority
    }
    if (!taskName || !deadline) {
        alert("Please enter all the fields");
        return;
    }
    tasks.push(task);
    tasks.sort(compareTasks);
    renderTasks();
    document.getElementById("taskName").value = "";
    document.getElementById("deadline").value = "";
    document.getElementById("priority").value = "1";

}
function renderTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {
        let task = tasks[i];
        let taskDiv = document.createElement("div");
        const label = ["🟢 Low", "🟡 Medium", "🔴 High"];
        taskDiv.className = "task";
        taskDiv.innerHTML = `
    <strong>${task.name}</strong>
    <span>Deadline: 📆 ${task.deadline}</span>
    <span>${label[task.priority - 1]}</span>
`;
    taskList.appendChild(taskDiv);
    }
}

function compareTasks(a, b) {
    let d1 = new Date(a.deadline).getTime();
    let d2 = new Date(b.deadline).getTime();

    if (d1 === d2) {
        return Number(b.priority) - Number(a.priority);
    }

    return d1 - d2;
}

