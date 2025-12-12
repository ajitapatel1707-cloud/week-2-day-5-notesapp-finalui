// src/Components/NoteCard.js

import React from 'react';

// Required for Minimum Requirement: Props used correctly
const NoteCard = ({ note, onDelete, onToggleComplete }) => {
    // Determine card style based on completion status (Interactive Feature)
    const cardClass = note.completed ? 'border-success shadow-sm' : 'border-warning';

    return (
        <div className={`card mb-3 ${cardClass}`}>
            <div className="card-body">
                {/* Props used correctly: Displaying dynamic data */}
                <h5 className="card-title text-primary">{note.title}</h5>
                <p className="card-text">{note.content}</p>
                <p className="card-subtitle mb-2 text-muted small">ID: {note.id}</p>

                {/* MINIMUM REQUIREMENT: One interactive feature (Toggle/Mark Complete) */}
                <button
                    className={`btn btn-sm me-2 ${note.completed ? 'btn-secondary' : 'btn-success'}`}
                    // Props used correctly: Passing function from parent
                    onClick={() => onToggleComplete(note.id)} 
                >
                    {note.completed ? 'Undo Complete' : 'Mark Complete'}
                </button>

                {/* MINIMUM REQUIREMENT: Delete button */}
                <button
                    className="btn btn-sm btn-danger"
                    // Props used correctly: Passing function from parent
                    onClick={() => onDelete(note.id)} 
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default NoteCard;