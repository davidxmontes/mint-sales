import { apiClient } from "./client";
import type { Interaction, InteractionCreate, InteractionUpdate } from "../types/interaction";

export function getInteractions(customerId: number): Promise<Interaction[]> {
    return apiClient<Interaction[]>(`/customers/${customerId}/interactions`);
}

export function createInteraction(customerId: number, data: InteractionCreate): Promise<Interaction> {
    return apiClient<Interaction>(`/customers/${customerId}/interactions`, {
        method: "POST",
        body: JSON.stringify(data)
    });
}

export function updateInteraction(customerId: number, id: number, data: InteractionUpdate): Promise<Interaction> {
    return apiClient<Interaction>(`/customers/${customerId}/interactions/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data)
    })
}

export function deleteInteraction(customerId: number, id: number): Promise<void> {
    return apiClient<void>(`/customers/${customerId}/interactions/${id}`, {
        method: "DELETE",
    });
}
