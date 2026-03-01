import { apiClient } from "./client";
import type { Note, NoteCreate } from "../types/note";

export function getNotes(customerId: number): Promise<Note[]> {
    return apiClient<Note[]>(`/customers/${customerId}/notes`);
}

export function createNote(customerId: number, data: NoteCreate): Promise<Note> {
    return apiClient<Note>(`/customers/${customerId}/notes`, {
        method: "POST",
        body: JSON.stringify(data)
    });
}

export function deleteNote(customerId: number, id: number): Promise<void> {
    return apiClient<void>(`/customers/${customerId}/notes/${id}`, {
        method: "DELETE",
    });
}
