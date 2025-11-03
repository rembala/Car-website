import axios from 'axios';

const API_URL = 'http://localhost:5069/api';

export async function registerUser(data: { username: string; email: string; password: string }) {
    const response = await axios.post(`${API_URL}/auth/register`, data);
    return response.data;
}

export async function loginUser(data: { email: string; password: string }) {
    const response = await axios.post(`${API_URL}/auth/login`, data);
    return response.data; // JWT token
}

export async function getUserProfile(token: string) {
    const response = await axios.get(`${API_URL}/users/me`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
}