// What the API returns
export interface Note {
    id: number;
    customer_id: number;
    content: string;
    created_at: string;
}

// What the client sends to create a note
export interface NoteCreate {
    content: string;
}