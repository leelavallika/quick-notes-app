export default function CreateNoteForm({

  title,
  setTitle,
  content,
  setContent,
  addNote,
  submitting,
  editingId

}) {

  return (

    <div className="bg-white shadow-md rounded-2xl p-5 mb-8 border border-slate-200">

      <h2 className="text-2xl font-semibold text-slate-800 mb-5">

        {editingId ? "Edit Note" : "Create New Note"}

      </h2>



      <div className="flex flex-col gap-3">

        <input
          type="text"
          placeholder="Enter note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />



        <textarea
          placeholder="Enter note content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="3"
          className="w-full p-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
        />



        <button
          onClick={addNote}
          disabled={submitting || !title || !content}
          className="bg-slate-800 text-white py-2 rounded-xl font-medium hover:bg-slate-900 transition disabled:bg-slate-400 disabled:cursor-not-allowed"
        >

          {
            submitting
              ? (editingId ? "Updating..." : "Adding...")
              : (editingId ? "Update Note" : "Add Note")
          }

        </button>

      </div>

    </div>

  );

}