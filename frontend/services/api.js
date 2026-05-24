const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const getNotes = async () => {

  const response = await fetch(BASE_URL);

  return response.json();

};



export const createNote = async (noteData) => {

  const response = await fetch(BASE_URL, {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(noteData)

  });

  return response.json();

};



export const updateNote = async (id, noteData) => {

  const response = await fetch(`${BASE_URL}/${id}`, {

    method: "PUT",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(noteData)

  });

  return response.json();

};



export const deleteNoteApi = async (id) => {

  const response = await fetch(`${BASE_URL}/${id}`, {

    method: "DELETE"

  });

  return response.json();

};