export const API_URL = 'http://127.0.0.1:8000';

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
    const token = localStorage.getItem('token')
    const res = await fetch(`${API_URL}${path}`, {
        ...init,
        headers: {
            'Content-Type' : 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {})
        }
    });
    if(!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(typeof body?.detail === 'string' ? body.detail : `Request failed ${res.status}`)
    }
    return res.json() as Promise<T>;
}