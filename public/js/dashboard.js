async function loadDashboard() {
    try {
        const notesRes = await fetch("/api/notes");
        const notes = await notesRes.json();

        const tasksRes = await fetch("/api/tasks");
        const tasks = await tasksRes.json();

        document.getElementById("noteCount").textContent = notes.length;
        document.getElementById("taskCount").textContent = tasks.length;

        const completed = tasks.filter(task => task.completed).length;
        document.getElementById("doneCount").textContent = completed;
    } catch (err) {
        console.error("Dashboard error:", err);
    }
}

window.addEventListener("DOMContentLoaded", loadDashboard);
