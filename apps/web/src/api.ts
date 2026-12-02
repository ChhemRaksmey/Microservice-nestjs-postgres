export interface User {
  id: number;
  name: string;
  email: string;
  createdAt: string;
}

export interface CreateUserInput {
  name: string;
  email: string;
}

const BASE = '/api';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(BASE + path, init);
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}

export const usersApi = {
  list: () => request<User[]>('/users'),
  get: (id: number | string) => request<User>(`/users/${id}`),
  create: (data: CreateUserInput) =>
    request<User>('/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }),
};
