const WORKER_URL = "https://notes-api.godwinjayakumar1.workers.dev"; // we will update this later

async function fetchNotes() {
  const res = await fetch(`${WORKER_URL}/notes`);
  const notes = await res.json();

  const list = document.getElementById("notesList");
  list.innerHTML = "";

  notes.forEach(note => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${note.text}
      <button onclick="deleteNote(${note.id})">Delete</button>
    `;
    list.appendChild(li);
  });
}

async function addNote() {
  const input = document.getElementById("noteInput");

  await fetch(`${WORKER_URL}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: input.value })
  });

  input.value = "";
  fetchNotes();
}

async function deleteNote(id) {
  await fetch(`${WORKER_URL}/notes/${id}`, {
    method: "DELETE"
  });

  fetchNotes();
}

fetchNotes();