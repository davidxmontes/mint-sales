export type InteractionType = "Call" | "Email" | "Meeting" | "Other";
 
// What the API returns
export interface Interaction {
    id: number;
    customer_id: number;
    type: InteractionType;
    outcome: string | null;
    notes: string | null;
    occurred_at: string;
    created_at: string;
}

// What the client sends to create an interaction
export interface InteractionCreate {
    type: InteractionType;
    outcome?: string | null;
    notes?: string | null;
    occurred_at: string;
}

// What the client sends to update an interaction
export interface InteractionUpdate {
    type?: InteractionType;
    outcome?: string | null;
    notes?: string | null;
    occurred_at?: string;
}