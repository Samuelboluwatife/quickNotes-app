notes = [];

editNoteID = null;


// function to open note dialog
openNoteDialog = (noteID = null) =>{
   const NoteDialog = document.getElementById('noteDialog');
   const noteTitle = document.getElementById('noteTitle');
   const noteContent = document.getElementById('noteContent')
  
   if(noteID){
    // edit mode
    // “Find the note I want, remember its number, and fill the form with its current words so I can change them.”
    const noteToEdit = notes.find(note => note.id == noteID);
    editNoteID = noteID;
    document.getElementById('dialogTitle').textContent = 'Edit Note';
    noteTitle.value = noteToEdit.title;
    noteContent.value = noteToEdit.content;
   }
   else{
    document.getElementById('dialogTitle').textContent = 'Add a Note';
    noteTitle.value = "";
    noteContent.value = "";
   }

    NoteDialog.showModal();
    noteTitle.focus();
}

// function to delete a note
function deleteNote(noteID){
    notes = notes.filter(note => note.id !== noteID);
    saveNotes()
    renderNotes()
}

// function to load notes from the local storage
function loadNotes(){
    savedNotes = localStorage.getItem('quickNotes');
    return savedNotes ? JSON.parse(savedNotes) : []
}

// function to render notes
function renderNotes(){
    const notesContainer = document.getElementById('notesContainer');
    if(notes.length == 0){
        // show some elements
        notesContainer.innerHTML = `
        <div class = 'empty-state'>
        <h2>No notes yet😊</h2>
        <p>Create your first note to get started!</p>
        <button class="add-note-btn" onclick="openNoteDialog()">+ Add Your First Note</button>
        </div>
        `
    }
        return notesContainer.innerHTML = notes.map(notes => `
        <div class ="note-card">
        <h3 class="note-title">${notes.title}</h3>
        <p class ="note-content">${notes.content}<p/>
        <p id ="dateContent" class ="date-content">${Date()}<p/>
        
         <div class ="note-actions">
        <button class = "edit-btn" title = "Edit Note" onClick="openNoteDialog('${notes.id}')">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16"><path fill="#333" d="M10.733 2.56a1.914 1.914 0 0 1 2.707 2.708L12.707 6l.263.262a1.75 1.75 0 0 1 0 2.475l-1.116 1.116a.5.5 0 0 1-.708-.707l1.117-1.116a.75.75 0 0 0 0-1.061L12 6.708l-5.955 5.954a1.65 1.65 0 0 1-.644.398l-2.743.915a.5.5 0 0 1-.632-.633L2.94 10.6a1.65 1.65 0 0 1 .398-.644z"/></svg>
        </button >
        <button class= "delete-btn" title="Delete Note" onClick="deleteNote('${notes.id}')">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#333" d="M7 4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2h4a1 1 0 1 1 0 2h-1.069l-.867 12.142A2 2 0 0 1 17.069 22H6.93a2 2 0 0 1-1.995-1.858L4.07 8H3a1 1 0 0 1 0-2h4zm2 2h6V4H9zM6.074 8l.857 12H17.07l.857-12zM10 10a1 1 0 0 1 1 1v6a1 1 0 1 1-2 0v-6a1 1 0 0 1 1-1m4 0a1 1 0 0 1 1 1v6a1 1 0 1 1-2 0v-6a1 1 0 0 1 1-1"/></svg>
        </button >
        </div>
        </div>
        `).join("");

   
}

// function to save notes
function saveNote(event){
    event.preventDefault();
    // get the value of the notetitile and content
    noteTitle = document.getElementById('noteTitle').value.trim();
    noteContent = document.getElementById('noteContent').value.trim();




    if(editNoteID){
        // update the existing note
        const noteIndex = notes.findIndex(note => note.id == editNoteID);
        notes[noteIndex] ={
            ...notes[noteIndex],
            title: noteTitle,
            content : noteContent
        }
    }
    else{
    notes.unshift({
        id : Date.now().toString(),
        title : noteTitle,
        content : noteContent,
    })
}
    saveNotes();
    renderNotes();

}

// function to save notes in a local storage
function saveNotes(){
    localStorage.setItem('quickNotes', JSON.stringify(notes))
}

// function to close note dialog
 function closeNoteDialog(){
    document.getElementById('noteDialog').close();
}
// function to switch to dark mode
function toggleButton(){
    const isDark = document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark': 'light' );
    document.getElementById("themeToggleBtn").textContent = isDark ? '🌞' : '🌙'

}
// apply stored theme
function applyStoredTheme(){
    if(localStorage.getItem ('theme') === "dark"){
        document.body.classList.add('dark-theme');
        document.getElementById("themeToggleBtn").textContent = '🌞' 
    }
}





document.addEventListener('DOMContentLoaded', function() {
notes = loadNotes();
renderNotes();
applyStoredTheme()

    // toggle dark mode 
    document.getElementById("themeToggleBtn").addEventListener('click', toggleButton)
// event listener to save note
document.getElementById('noteForm').addEventListener('submit', saveNote);

// event listener that closes the dialog box when ever the window is clicked
document.getElementById('noteDialog').addEventListener('click', function(event){
        if(event.target === this){
            closeNoteDialog()
        }
    })
})