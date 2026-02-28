export type CustomerStage = "Lead" | "Active" | "Closed";

export interface Customer {
    id: number;
    name: string;
    email: string | null;
    phone: string | null;
    company: string | null;
    stage: CustomerStage;
    preferences: Record<string, string> | null;
    last_contact: string | null;
    created_at: string;
    updated_at: string;
}

export interface CustomerCreate {
    name: string;
    email?: string | null;
    phone?: string | null;
    company?: string | null;
    stage?: CustomerStage;
    preferences?: Record<string, string> | null;
}

export interface CustomerUpdate {
    name?: string;
    email?: string | null;
    phone?: string | null;
    company?: string | null;
    stage?: CustomerStage;
    preferences?: Record<string, string> | null;
}

