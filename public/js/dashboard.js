// ==============================
// AI Workspace Pro Dashboard
// ==============================

async function loadDashboard() {
    try {
        // Load notes
        const notesRes = await fetch("/api/notes");
        const notes = await notesRes.json();

        // Load tasks
        const tasksRes = await fetch("/api/tasks");
        const tasks = await tasksRes.json();

        // Statistics
        document.getElementById("noteCount").textContent = notes.length;
        document.getElementById("taskCount").textContent = tasks.length;

        const completed = tasks.filter(t => t.completed).length;
        document.getElementById("doneCount").textContent = completed;

        // Recent Notes
        const recentNotes = document.getElementById("recentNotes");

        if (recentNotes) {
            recentNotes.innerHTML = "";

            if (notes.length === 0) {
                recentNotes.innerHTML = "<p>No notes yet.</p>";
            } else {
                notes.slice(-5).reverse().forEach(note => {
                    recentNotes.innerHTML += `
                        <div class="card" style="margin-bottom:10px;">
                            <strong>${note.title}</strong>
                            <p>${note.content}</p>
                        </div>
                    `;
                });
            }
        }

        // Recent Tasks
        const recentTasks = document.getElementById("recentTasks");

        if (recentTasks) {
            recentTasks.innerHTML = "";

            if (tasks.length === 0) {
                recentTasks.innerHTML = "<p>No tasks yet.</p>";
            } else {
                tasks.slice(-5).reverse().forEach(task => {
                    recentTasks.innerHTML += `
                        <div class="card" style="margin-bottom:10px;">
                            ${task.completed ? "✅" : "⬜"} ${task.text}
                        </div>
                    `;
                });
            }
        }

    } catch (err) {
        console.error(err);
    }
}

// ==============================
// Live Clock
// ==============================

function updateClock() {
    const clock = document.getElementById("clock");

    if (!clock) return;

    clock.textContent = new Date().toLocaleString();
}

setInterval(updateClock, 1000);

// ==============================
// Search
// ==============================

function searchDashboard() {

    const input = document
        .getElementById("search")
        .value
        .toLowerCase();

    document.querySelectorAll(".panel,.card").forEach(item => {

        item.style.display =
            item.innerText.toLowerCase().includes(input)
            ? ""
            : "none";

    });

}

// ==============================
// Start App
// ==============================

window.onload = () => {

    updateClock();

    loadDashboard();

};
