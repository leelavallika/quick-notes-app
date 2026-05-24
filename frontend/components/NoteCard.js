export default function NoteCard({

  note,
  deleteNote,
  editNote

}) {

  return (

    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition mb-5">

      <h3 className="text-xl md:text-2xl font-semibold text-slate-800 mb-2">

        {note.title}

      </h3>



      <p className="text-slate-600 mb-5 leading-relaxed">

        {note.content}

      </p>

      <p className="text-sm text-slate-400 mb-5">

  Created: {

    note.createdAt
      ? new Date(note.createdAt).toLocaleDateString()
      : "Recently"

  }

</p>



      <div className="flex flex-col md:flex-row gap-3">

        <button
          onClick={() => editNote(note)}
          className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition w-full md:w-auto"
        >

          Edit

        </button>



        <button
          onClick={() => deleteNote(note.id)}
          className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition w-full md:w-auto"
        >

          Delete

        </button>

      </div>

    </div>

  );

}