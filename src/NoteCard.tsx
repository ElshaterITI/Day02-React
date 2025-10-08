import { useState } from "react";

export default function NotesCard() {
    const [notes, setNotes] = useState([
        { id: 1, text: "Finish React project", isDone: false },
        { id: 2, text: "Read TypeScript documentation", isDone: false },
        { id: 3, text: "Go for a walk", isDone: false },
        { id: 4, text: "Call Mom", isDone: false },
    ]);

    const toggleDone = (id: number) => {
        setNotes((prevNotes) =>
            prevNotes.map((note) =>
                note.id === id ? { ...note, isDone: !note.isDone } : note
            )
        );
    };

    return (
        <>
            <div className="notes-list-container card">
                {notes.map((note) => (
                    <div
                        key={note.id}
                        onClick={() => toggleDone(note.id)}
                        className={`note-card ${note.isDone ? "done" : ""}`}
                    >
                        {note.text}
                    </div>
                ))}
            </div>

            <style>{`
        .notes-list-container {
            display: flex;
            flex-direction: column;
            gap: 12px;
            padding: 16px;
            max-width: 400px;
            margin: 0 auto;
        }

        .note-card {
            background-color: white;
            color: black;
            padding: 12px 16px;
            border-radius: 12px;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
            cursor: pointer;
            user-select: none;
            transition: all 0.25s ease;
        }

        .note-card:hover {
            transform: scale(1.02);
            background-color: #f9fafb;
        }

        .note-card.done {
          background-color: #a7f3d0; /* light green */
          color: #4b5563; /* gray */
            text-decoration: line-through;
            transform: scale(1.01);
        }
        `}</style>
        </>
    );
}
