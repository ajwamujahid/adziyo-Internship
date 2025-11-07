#!/usr/bin/env node
import fs from "fs";
import path  from "path";
import { fileURLToPath } from "url";
import EventEmitter from "events";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const notesPath = path.join(__dirname, "notes.json");

function ensureNotesFile() {
    if (!fs.existsSync(notesPath)){
        fs.writeFileSync(notesPath, JSON.stringify([]));
    }
}

ensureNotesFile();

function getNotes() {
    try {
        const data = fs.readFileSync(notesPath, "utf-8");
        return JSON.parse(data || "[]" );
    } catch (err) {
        return [];
    }
    }
    function saveNotes(notes) {
        fs.writeFileSync(notesPath, JSON.stringify(notes, null, 2));
    }
function addNote (text) {
    if (!text || text.trim() === "" ){
        console.log("Cannot add an empty note.");
        return;
    }
    const notes = getNotes();
    const note = { id: Date.now(), text: text.trim(), createdAt: new Date().toISOString() };
     notes.push(note);
     saveNotes(notes);
     console.log(`Note added (id: ${note.id})`);
}

function listNotes() {
    const notes = getNotes();
    if(notes.length === 0) {
        console.log("(no notes yet)");
        return;
    }
    console.log(`\nYou have ${notes.length} note${notes.length >1 ? "s" : "" }:\n`);
      notes.forEach((n) => {
        console.log(`${n.id} - ${n.text}`);
      });
      console.log("");
}


function deleteNote(id) {
    if(!id) {
        console.log("Please provide an id to delete a note");
        return;
    }
const notes = getNotes();
const filtered = notes.filter((n) => String(n.id) !== String(id));
if(filtered.length === notes.length ) {
    console.log(`No note found with id ${id}`);
    return;
}
saveNotes(filtered);
console.log(`Note ${id} deleted.`);
}

function clearNotes() {
    saveNotes([]);
    console.log("All notes cleared");
}
function showHelp() {
    console.log(`\nnotes CLI commands:\n
    notes add <text>       Add a new note\n  notes list             List all notes\n  notes delete <id>      Delete note by id\n  notes clear            Delete all notes\n  notes --help           Show this help\n`);
  }
  
const ee = new EventEmitter();

ee.on("added", (note) => {

});

const [,, command, ...rest] = process.argv;
const arg = rest.join(" ");
switch (command){
    case "add":
    addNote(arg);
    ee.emit("added", arg);
    break;
    case "list":
        listNotes();
        break;
        case "delete":
            deleteNote(rest[0]);
            break;
            case "clear":
                clearNotes();
                break;
                case "-h":
                    case "--help":
                        case "help":
                            default:
                                showHelp();

}