import NoteCard from "./NoteCard";



export default function NotesList({

  notes,
  deleteNote,
  loading,
  error,
  editNote

}) {

  if (loading) {

    return (

      <div className="text-center text-slate-600 mt-6">

        Loading notes...

      </div>

    );

  }



  if (error) {

    return (

      <div className="bg-red-100 text-red-600 border border-red-300 rounded-xl p-4 mt-6 text-center">

        {error}

      </div>

    );

  }



  if (notes.length === 0) {

    return (

      <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center shadow-sm">

        <h2 className="text-2xl font-semibold text-slate-700 mb-2">

          No Notes created

        </h2>

        <p className="text-slate-500 ">

          Start creating your first note.

        </p>

      </div>

    );

  }



  return (

    <div className="space-y-4">

      {notes.map((note) => (

        <NoteCard
          key={note.id}
          note={note}
          deleteNote={deleteNote}
          editNote={editNote}
        />

      ))}

    </div>

  );

}