#!/usr/bin/env node

import chalk from "chalk";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

// 1. Get the location of this file
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 2. Create the path for our notes file
const NOTES_FILE = path.join(__dirname, "notes.json");

// 3. Read existing notes
async function loadNotes() {
  try {
    const data = await readFile(NOTES_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

// 4. Save notes
async function saveNotes(notes) {
  await writeFile(NOTES_FILE, JSON.stringify(notes, null, 2));
}

// 5. Add a new note
async function addNote(noteText) {
  if (!noteText) {
    console.log(chalk.red("Error: Please provide a note."));
    console.log(chalk.dim('Hint: notes add "Your note here"'));
    return;
  }

  const notes = await loadNotes();

  const newNote = {
    id: Date.now(),
    text: noteText,
    createdAt: new Date().toISOString(),
  };

  notes.push(newNote);

  await saveNotes(notes);

  console.log(chalk.green("Success! Note added."));
  console.log(chalk.dim(`Note: ${noteText}`));
}

// 6. List all notes
async function listNotes() {
  const notes = await loadNotes();

  if (notes.length === 0) {
    console.log(chalk.dim("No notes found."));
    console.log(chalk.dim('Hint: Add one using notes add "Your note"'));
    return;
  }

  console.log(chalk.green("\nYour Notes:\n"));

  notes.forEach((note, index) => {
    console.log(`${index + 1}. ${note.text}`);
  });
}

// 7. Read commands from the terminal
async function main() {
  const args = process.argv.slice(2);

  const command = args[0];
  const noteText = args.slice(1).join(" ");

  if (command === "add") {
    await addNote(noteText);
  } else if (command === "list") {
    await listNotes();
  } else {
    console.log(chalk.red("Unknown command."));
    console.log(chalk.dim("Available commands:"));
    console.log(chalk.dim('  notes add "Your note"'));
    console.log(chalk.dim("  notes list"));
  }
}

// 8. Run the application
main().catch((error) => {
  console.error(chalk.red(`Error: ${error.message}`));
  process.exitCode = 1;
});
