import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getStoredNotes, saveNotes } from '../context/AuthContext'

type Note = {
  id: string
  title: string
  content: string
  createdAt: string
}

export function NotesPage() {
  const { currentUserEmail, logout } = useAuth()
  const navigate = useNavigate()
  const [notes, setNotes] = useState<Note[]>([])
  const [noteTitle, setNoteTitle] = useState('')
  const [noteContent, setNoteContent] = useState('')

  useEffect(() => {
    if (!currentUserEmail) {
      navigate('/login', { replace: true })
      return
    }
    setNotes(getStoredNotes(currentUserEmail))
  }, [currentUserEmail, navigate])

  function handleAddNote(e: React.FormEvent) {
    e.preventDefault()
    if (!currentUserEmail) return
    if (!noteTitle.trim() && !noteContent.trim()) return

    const newNote: Note = {
      id: crypto.randomUUID(),
      title: noteTitle.trim() || 'Untitled note',
      content: noteContent.trim(),
      createdAt: new Date().toISOString(),
    }

    const updated = [newNote, ...notes]
    setNotes(updated)
    saveNotes(currentUserEmail, updated)
    setNoteTitle('')
    setNoteContent('')
  }

  function handleDeleteNote(id: string) {
    if (!currentUserEmail) return
    const updated = notes.filter((n) => n.id !== id)
    setNotes(updated)
    saveNotes(currentUserEmail, updated)
  }

  if (!currentUserEmail) return null

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="dot" />
          <div>
            <h1 style={{ fontFamily: 'cursive', textAlign: 'center', fontSize: '2.5rem' }}>NoteNest</h1>
            <p>Hi, {currentUserEmail}</p>
          </div>
        </div>
        <button className="ghost-button" onClick={() => { logout(); navigate('/login'); }}>
          Log out
        </button>
      </aside>

      <main className="main">
        <section className="composer">
          <h2>Create a note</h2>
          <form className="note-form" onSubmit={handleAddNote}>
            <input
              type="text"
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              placeholder="Title"
            />
            <textarea
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="Write your note here..."
              rows={4}
            />
            <div className="composer-footer">
              <button type="submit" className="primary-button">
                Save note
              </button>
            </div>
          </form>
        </section>

        <section className="notes-list">
          <h2 style={{ fontFamily: 'serif', fontSize: '1.2rem' }}>Your notes</h2>
          {notes.length === 0 ? (
            <p className="empty-state">
              You don't have any notes yet. Start by writing your first thought above.
            </p>
          ) : (
            <ul>
              {notes.map((note) => (
                <li key={note.id} className="note-card">
                  <div className="note-header">
                    <h3>{note.title}</h3>
                    <time>
                      {new Date(note.createdAt).toLocaleString(undefined, {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </time>
                  </div>
                  {note.content && <p className="note-body">{note.content}</p>}
                  <button
                    className="ghost-button small"
                    onClick={() => handleDeleteNote(note.id)}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  )
}
