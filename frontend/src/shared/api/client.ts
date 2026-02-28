const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

export async function apiClient<T>(
    endpoint: string,
    options?: RequestInit
): Promise<T> {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        headers: {
            "Content-Type": "application/json",
        },
        ...options,
    })

    if (!response.ok) {
        const error = await response.json().catch(() => null);
        throw new Error(error?.detail ?? `Request failed: ${response.status}`);
    }

    if (response.status === 204) {
        return undefined as T;
    }

    return response.json()
};