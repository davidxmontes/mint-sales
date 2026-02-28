import { apiClient } from "./client";
import type { Customer, CustomerCreate, CustomerUpdate } from "../types/customer";

export function getCustomers(): Promise<Customer[]> {
    return apiClient<Customer[]>("/customers");
}

export function getCustomer(id: number): Promise<Customer> {
    return apiClient<Customer>(`/customers/${id}`);
}

export function createCustomer(data: CustomerCreate): Promise<Customer> {
    return apiClient<Customer>("/customers", {
        method: "POST",
        body: JSON.stringify(data)
    });
}

export function updateCustomer(id: number, data: CustomerUpdate): Promise<Customer> {
    return apiClient<Customer>(`/customers/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data)
    })
}

export function deleteCustomer(id: number): Promise<void> {
    return apiClient<void>(`/customers/${id}`, {
        method: "DELETE",
    });
}
