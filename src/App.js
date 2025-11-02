import React from 'react';
import { useState, useEffect } from 'react';

function App() {
  const [note, setNote] = useState('');
  const [notesList, setNotesList] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('notes'));
    if (saved) setNotesList(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notesList));
  }, [notesList]);

  const addNote = () => {
    if (note.trim() === '') return;
    setNotesList([...notesList, note]);
    setNote('');
  };

  const deleteNote = (index) => {
    setNotesList(notesList.filter((_, i) => i !== index));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Notes App 📝 (Saved Automatically)</h2>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write a note..."
        style={{ width: '100%', height: '70px', marginBottom: '10px' }}
      ></textarea>

      <button onClick={addNote} style={{ padding: '10px 15px' }}>
        Add Note
      </button>

      <ul style={{ marginTop: '20px' }}>
        {notesList.map((item, index) => (
          <li key={index} style={{ marginBottom: '10px' }}>
            {item}
            <button
              onClick={() => deleteNote(index)}
              style={{ marginLeft: '10px', color: 'red' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
