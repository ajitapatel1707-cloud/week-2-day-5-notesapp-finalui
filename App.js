// src/App.js

import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import NoteCard from './Components/NoteCard'; // Import the NoteCard Components

// --- DUMMY SECTION COMPONENTS ---
const Home = () => (
    <div className="p-4 text-center">
        <h2>🏡 Welcome to the Notes App!</h2>
        <p className="lead">This is the Home Page.</p>
    </div>
);
const About = () => (
    <div className="p-4 text-center">
        <h2>ℹ️ About This Project</h2>
        <p>This Notes App UI is built for the Day 5 assignment requirements using React and Bootstrap.</p>
    </div>
);
// --- END DUMMY COMPONENTS ---


function App() {
    // MINIMUM REQUIREMENT: At least 2-3 useState examples
    
    // 1. STATE FOR SECTION SWITCHING (useState Example 1)
    const [activeSection, setActiveSection] = useState('Project'); 

    // 2. STATE FOR NOTES DATA (useState Example 2)
    const [notes, setNotes] = useState([
        { id: 1, title: "Task List", content: "Implement ItemCard, Form, Delete, and Clear All buttons.", completed: false },
        { id: 2, title: "Meeting Reminder", content: "Conference call tomorrow at 11 AM IST.", completed: true },
    ]);

    // 3. STATE FOR ADDING NEW NOTE FORM (useState Example 3)
    const [newNoteTitle, setNewNoteTitle] = useState('');
    const [newNoteContent, setNewNoteContent] = useState('');
    
    // ------------------------------------
    // CRUD FUNCTIONS
    // ------------------------------------

    // Delete Button Function (MINIMUM REQUIREMENT: Delete button)
    const handleDeleteNote = (idToDelete) => {
        const updatedNotes = notes.filter(note => note.id !== idToDelete);
        setNotes(updatedNotes);
    };

    // Toggle Complete Function (MINIMUM REQUIREMENT: One interactive feature)
    const handleToggleComplete = (idToToggle) => {
        const updatedNotes = notes.map(note => {
            if (note.id === idToToggle) {
                return { ...note, completed: !note.completed };
            }
            return note;
        });
        setNotes(updatedNotes);
    };
    
    // Add Item Function (MINIMUM REQUIREMENT: A functional form to add items)
    const handleAddNote = (e) => {
        e.preventDefault(); // Prevent default form submission behavior

        if (!newNoteTitle || !newNoteContent) {
            alert("Title and content cannot be empty!");
            return;
        }

        const newNote = {
            id: Date.now(), // Use timestamp for a unique ID
            title: newNoteTitle,
            content: newNoteContent,
            completed: false,
        };

        // Add new note to the beginning of the list
        setNotes([newNote, ...notes]);
        
        // Clear the form fields after submission
        setNewNoteTitle('');
        setNewNoteContent('');
    };

    // Clear All Button Function (MINIMUM REQUIREMENT: Clear all button)
    const handleClearAll = () => {
        if (window.confirm("Are you sure you want to delete ALL notes?")) {
            setNotes([]);
        }
    };

    // Function to conditionally render the active section component
    const renderSection = () => {
        if (activeSection === 'Home') {
            return <Home />;
        }
        if (activeSection === 'About') {
            return <About />;
        }
        if (activeSection === 'Project') {
            return (
                <div className="container mt-4">
                    <h1>📝 Notes App Project UI</h1>
                    
                    {/* ------------------------------------ */}
                    {/* NOTES ADD FORM */}
                    {/* ------------------------------------ */}
                    <div className="card shadow mb-5">
                        <div className="card-header bg-light">
                            <h5>Add New Note</h5>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleAddNote}>
                                <div className="mb-3">
                                    <label htmlFor="noteTitle" className="form-label">Note Title</label>
                                    <input 
                                        type="text" 
                                        className="form-control" 
                                        id="noteTitle"
                                        value={newNoteTitle}
                                        onChange={(e) => setNewNoteTitle(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="noteContent" className="form-label">Content</label>
                                    <textarea 
                                        className="form-control" 
                                        id="noteContent" 
                                        rows="3"
                                        value={newNoteContent}
                                        onChange={(e) => setNewNoteContent(e.target.value)}
                                        required
                                    ></textarea>
                                </div>
                                <button type="submit" className="btn btn-primary me-2">Add Note</button>
                                {/* Clear All Button */}
                                <button type="button" className="btn btn-danger" onClick={handleClearAll}>
                                    Clear All Notes
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* ------------------------------------ */}
                    {/* LIST SHOWING ALL ITEMS */}
                    {/* ------------------------------------ */}
                    <div className="mt-4">
                        <h2>📌 My Notes ({notes.length} total)</h2>
                        
                        <div className="row">
                            {notes.length === 0 ? (
                                <div className="col-12"><p className="text-muted mt-3">No notes found. Please add a new note!</p></div>
                            ) : (
                                notes.map(note => (
                                    <div key={note.id} className="col-sm-6 col-md-4 col-lg-3 mb-4">
                                        {/* MINIMUM REQUIREMENT: ItemCard component & Props used correctly */}
                                        <NoteCard 
                                            note={note} 
                                            onDelete={handleDeleteNote}
                                            onToggleComplete={handleToggleComplete}
                                        />
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            );
        }
    };
    
    return (
        <div className="d-flex flex-column min-vh-100"> 
            
            {/* MINIMUM REQUIREMENT: NavBar with 3 buttons & State-based section switching */}
            <nav className="navbar navbar-expand-lg navbar-dark bg-primary sticky-top">
                <div className="container-fluid container">
                    <a className="navbar-brand" href="#top">Notes Master</a>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            {['Home', 'About', 'Project'].map((section) => (
                                <li className="nav-item" key={section}>
                                    <button 
                                        className={`nav-link btn btn-link ${activeSection === section ? 'active text-white bg-dark rounded' : ''}`} 
                                        onClick={() => setActiveSection(section)}
                                    >
                                        {section}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </nav>
            
            <main className="flex-grow-1">
                {renderSection()}
            </main>

            {/* MINIMUM REQUIREMENT: Footer at bottom & Clean Bootstrap styling */}
            <footer className="bg-dark text-white text-center p-3 mt-auto">
                <div className="container">
                    © 2025 Day 5 Notes App UI Prototype
                </div>
            </footer>
        </div>
    );
}

export default App;