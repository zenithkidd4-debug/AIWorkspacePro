async function loadNotes() {
    const response = await fetch("/api/notes");
    const notes = await response.json();

    const notesList = document.getElementById("notesList");

    if (!notesList) return;

    notesList.innerHTML = "";

    notes.forEach(note => {

        notesList.innerHTML += `
            <div class="card mb-3">
                <div class="card-body">

                    <h5>${note.title}</h5>

                    <p>${note.content}</p>

                    <button
                        class="btn btn-danger btn-sm"
                        onclick="deleteNote(${note.id})">

                        Delete

                    </button>

                </div>
            </div>
        `;
    });
}

async function addNote() {

    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("content").value.trim();

    if (!title || !content) {
        alert("Please enter a title and content.");
        return;
    }

    await fetch("/api/notes", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            title,
            content
        })

    });

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";

    loadNotes();
}

async function deleteNote(id) {

    await fetch("/api/notes/" + id, {
        method: "DELETE"
    });

    loadNotes();
}

window.onload = loadNotes;
