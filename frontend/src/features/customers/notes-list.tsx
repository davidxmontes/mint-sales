import { useEffect, useState } from "react";
import { getNotes, createNote} from "../../shared/api/note-api";
import type { Note } from "../../shared/types/note";

export function NotesList({ customerId }: { customerId: number }) {
    const [notes, setNotes] = useState<Note[]>([]);
    const [content, setNoteContent] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        getNotes(customerId)
            .then(setNotes)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [customerId]);

    function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
        setNoteContent(e.target.value)
    }
    
    function handleSubmit() {
        createNote(customerId, { content })
            .then((newNote) => {
                setNotes([...notes, newNote]);  // add to existing list
                setNoteContent("");                 // clear the textarea
                setShowForm(false);             // hide the form
            });
    }


    if (loading) return <p className="p-4 text-secondary-500">Loading notes...</p>;
    if (error) return <p className="p-4 text-danger-500">Error: {error}</p>;
    // if (notes.length === 0) return <p className="p-4 text-secondary-500">No notes for this customer.</p>;

    return (
        <div className="space-y-4">
            {!showForm && (<button onClick={() => setShowForm(true)} className="px-3 py-1 bg-primary-500 text-white rounded-md hover:bg-primary-600 text-sm">Add Note</button>)}
            <div className="space-y-3">
                {showForm && (
                    <div className="space-y-2">
                        <p className="mb-2 text-sm text-secondary-500">Enter note content and submit:</p>
                        <textarea
                            value={content}
                            onChange={handleChange}
                            className="w-full p-2 border border-secondary-200 rounded-md"
                        />
                        <div className="flex gap-2">
                            <button
                                onClick={handleSubmit}
                                className="px-3 py-1 bg-primary-500 text-white rounded-md hover:bg-primary-600 text-sm"
                            >
                                Submit
                            </button>
                            <button
                                onClick={() => setShowForm(false)}
                                className="px-3 py-1 bg-secondary-500 text-white rounded-md hover:bg-secondary-600 text-sm"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
                {notes.length === 0
                    ? <p className="text-sm text-secondary-500">No notes yet.</p>
                    : notes.map((note) => (
                        <div key={note.id} className="border border-secondary-200 rounded-md p-3 bg-secondary-50">
                            <p className="text-sm text-secondary-700">{note.content}</p>
                            <p className="text-xs text-secondary-500 mt-1">{new Date(note.created_at).toLocaleString()}</p>
                        </div>
                    ))
                }

            </div>
        </div>
    );
}