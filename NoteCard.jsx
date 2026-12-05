
function NoteCard({ note, onEdit, onDelete }) {
  return (
    <article className="note-card">
      <div className="card-top">
        <span className="note-dot"></span>

        <div>
          <button
            className="edit-btn"
            onClick={() => onEdit(note)}
          >
            Edit
          </button>

          <button
            className="delete-btn"
            onClick={() => onDelete(note.id)}
          >
            Delete
          </button>
        </div>
      </div>

      <h3>{note.title}</h3>

      <p className="note-description">
        {note.content}
      </p>

      <div className="card-footer">
        <span>{note.date}</span>
        <span>↗</span>
      </div>
    </article>
  )
}

export default NoteCard
