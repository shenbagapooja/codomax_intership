
import './App.css'
import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import NoteCard from './components/NoteCard'

function App() {
  const [notes, setNotes] = useState(() => {
    try {
      const savedNotes = localStorage.getItem("notes")

      if (savedNotes !== null) {
        return JSON.parse(savedNotes)
      }
    } catch (error) {
      console.error("Error loading notes:", error)
    }

    return [
      {
        id: 1,
        title: "Welcome to NoteSpace",
        content: "Your personal space to capture thoughts, organize ideas and keep everything in one place.",
        date: "Today"
      },
      {
        id: 2,
        title: "Project Ideas",
        content: "Explore new project concepts, plan features and turn creative ideas into reality.",
        date: "Yesterday"
      },
      {
        id: 3,
        title: "Daily Reminders",
        content: "Stay focused on your goals and keep track of important daily activities.",
        date: "Dec 3, 2026"
      }
    ]
  })

  const [searchTerm, setSearchTerm] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [newTitle, setNewTitle] = useState("")
  const [newContent, setNewContent] = useState("")
  const [editingNoteId, setEditingNoteId] = useState(null)

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes))
  }, [notes])

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const openNewNoteForm = () => {
    setEditingNoteId(null)
    setNewTitle("")
    setNewContent("")
    setShowForm(true)
  }

  const editNote = (note) => {
    setEditingNoteId(note.id)
    setNewTitle(note.title)
    setNewContent(note.content)
    setShowForm(true)
  }

  const saveNote = () => {
    if (newTitle.trim() === "" || newContent.trim() === "") {
      alert("Please enter both title and content!")
      return
    }

    if (editingNoteId !== null) {
      setNotes((previousNotes) =>
        previousNotes.map((note) =>
          note.id === editingNoteId
            ? {
                ...note,
                title: newTitle.trim(),
                content: newContent.trim(),
                date: "Edited just now"
              }
            : note
        )
      )
    } else {
      const newNote = {
        id: Date.now(),
        title: newTitle.trim(),
        content: newContent.trim(),
        date: "Just now"
      }

      setNotes((previousNotes) => [newNote, ...previousNotes])
    }

    setNewTitle("")
    setNewContent("")
    setEditingNoteId(null)
    setShowForm(false)
  }

  const deleteNote = (id) => {
    setNotes((previousNotes) =>
      previousNotes.filter((note) => note.id !== id)
    )
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="app">
            <aside className="sidebar">
              <div className="logo">
                <span className="logo-icon">N</span>
                <h2>NoteSpace</h2>
              </div>

              <p className="menu-title">MENU</p>

              <nav className="side-menu">
                <div className="menu-item active">▤ <span>All Notes</span></div>
                <div className="menu-item">☆ <span>Favorites</span></div>
                <div className="menu-item">▱ <span>Archive</span></div>
                <div className="menu-item">♲ <span>Trash</span></div>
              </nav>

              <div className="sidebar-bottom">
                <p>YOUR PERSONAL</p>
                <p>SPACE FOR IDEAS.</p>
              </div>
            </aside>

            <main className="main-content">
              <header className="topbar">
                <div>
                  <span className="top-label">MY WORKSPACE</span>
                  <p>Personal Dashboard</p>
                </div>
                <div className="profile">P</div>
              </header>

              <section className="dashboard">
                <div className="welcome-section">
                  <div>
                    <p className="greeting">WELCOME BACK 👋</p>
                    <h1>Your thoughts, <span>organized.</span></h1>
                    <p className="welcome-text">
                      Keep your ideas safe and everything in one place.
                    </p>
                  </div>

                  <button className="add-btn" onClick={openNewNoteForm}>
                    + Create New Note
                  </button>

                  {showForm && (
                    <div className="note-form">
                      <h2>
                        {editingNoteId !== null ? "Edit Note" : "Create a New Note"}
                      </h2>

                      <input
                        type="text"
                        placeholder="Enter note title"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                      />

                      <textarea
                        placeholder="Write your note..."
                        value={newContent}
                        onChange={(e) => setNewContent(e.target.value)}
                      />

                      <button onClick={saveNote}>
                        {editingNoteId !== null ? "Update Note" : "Save Note"}
                      </button>

                      <button
                        onClick={() => {
                          setShowForm(false)
                          setEditingNoteId(null)
                          setNewTitle("")
                          setNewContent("")
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>

                <div className="section-heading">
                  <div>
                    <h2>All Notes</h2>
                    <p>Your collection of thoughts and ideas</p>
                  </div>

                  <span className="note-count">
                    {String(notes.length).padStart(2, "0")} NOTES
                  </span>
                </div>

                <div className="search-container">
                  <span>⌕</span>
                  <input
                    type="text"
                    placeholder="Search your notes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                <div className="notes-grid">
                  {filteredNotes.map((note) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      onEdit={editNote}
                      onDelete={deleteNote}
                    />
                  ))}
                </div>

                {filteredNotes.length === 0 && (
                  <p className="empty-message">No notes found.</p>
                )}
              </section>
            </main>
          </div>
        }
      />
    </Routes>
  )
}

export default App
