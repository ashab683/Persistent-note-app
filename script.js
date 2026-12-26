let noteInput = document.getElementById("noteInput");

let addNoteBtn = document.getElementById("addNoteBtn");

let notesList = document.getElementById("notesList");

let clearNotesBtn = document.getElementById("clearNotesBtn");

let notes = [];

// on clicking button
addNoteBtn.addEventListener("click",()=>{
    let note = noteInput.value
    if(note.trim()===""){
       alert("please write a note")
       return;
    }
    else{
        notes.push(note);
        localStorage.setItem("notes",JSON.stringify(notes))
        noteInput.value = "";
        displayNotes();  // this display note and delete btn
    }
    
})

function displayNotes(){
    notesList.innerHTML = "";
    notes.forEach((note,index) => {
        let li = document.createElement("li");
        li.textContent = note

        let deleteBtn = document.createElement("button")
deleteBtn.textContent = "Delete"

deleteBtn.addEventListener("click",()=>{
    notes.splice(index, 1);
    
localStorage.setItem("notes", JSON.stringify(notes));
displayNotes()
})
            li.appendChild(deleteBtn);
        notesList.appendChild(li)
    });
}
let savedNotes = localStorage.getItem("notes")
if(savedNotes!==null){
   notes = JSON.parse(savedNotes)

}
   displayNotes()


   clearNotesBtn.addEventListener("click",()=>{
    notes = [];

    localStorage.setItem("notes", JSON.stringify(notes));
    displayNotes()
   })






   
