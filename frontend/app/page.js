"use client";

import { useEffect, useState } from "react";

import CreateNoteForm from "../components/CreateNoteForm";
import NotesList from "../components/NotesList";

import {
  getNotes,
  createNote,
  updateNote,
  deleteNoteApi
} from "../services/api";



export default function Home() {

  const [notes, setNotes] = useState([]);

  const [title, setTitle] = useState("");

  const [content, setContent] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [submitting, setSubmitting] = useState(false);

  const [editingId, setEditingId] = useState(null);



  useEffect(() => {

    fetchNotes();

  }, []);



  const fetchNotes = async () => {

    try {

      setLoading(true);

      setError("");

      const data = await getNotes();

      setNotes(data);

    } catch (error) {

      setError("Failed to fetch notes");

    } finally {

      setLoading(false);

    }

  };



  const addNote = async () => {

    try {

      setSubmitting(true);

      const newNote = {
        title,
        content
      };

      if (editingId) {

        await updateNote(editingId, newNote);

        setEditingId(null);

      } else {

        await createNote(newNote);

      }

      fetchNotes();

      setTitle("");

      setContent("");

    } catch (error) {

      setError("Failed to save note");

    } finally {

      setSubmitting(false);

    }

  };



  const editNote = (note) => {

    setTitle(note.title);

    setContent(note.content);

    setEditingId(note.id);

  };



const deleteNote = async (id) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this note?"
  );

  if (!confirmDelete) {
    return;
  }

  await deleteNoteApi(id);

  fetchNotes();

};



  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 py-10 px-4">

      <h1 className="text-4xl md:text-5xl font-bold text-center text-slate-800 mb-3 tracking-tight">
        Notes App
      </h1>
     <p className="text-center text-slate-500 mb-10 text-lg">
  Note your thoughts 
</p>
  
  <div className="max-w-3xl mx-auto">

      <CreateNoteForm
        title={title}
        setTitle={setTitle}
        content={content}
        setContent={setContent}
        addNote={addNote}
        submitting={submitting}
        editingId={editingId}
      />



      <NotesList
        notes={notes}
        deleteNote={deleteNote}
        loading={loading}
        error={error}
        editNote={editNote}
      />
    </div>
    </div>

  );

}