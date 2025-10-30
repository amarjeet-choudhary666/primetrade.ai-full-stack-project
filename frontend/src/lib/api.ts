const API_BASE_URL = 'http://localhost:3001/v1/api';

export interface User {
  id: number;
  name: string;
  email: string;
  createdAt: string;
}

export interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  userId: number;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  success: boolean;
  data: {
    user: User;
    accessToken: string;
    refreshToken: string;
  };
  message: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

class ApiClient {
  private getAuthHeaders() {
    const token = localStorage.getItem('accessToken');
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const config: RequestInit = {
      headers: this.getAuthHeaders(),
      ...options,
    };

    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  }

  // Auth endpoints
  async register(userData: { name: string; email: string; password: string }) {
    return this.request<AuthResponse>('/user/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(credentials: { email: string; password: string }) {
    return this.request<AuthResponse>('/user/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async getProfile() {
    return this.request<ApiResponse<User>>('/user/profile');
  }

  async updateProfile(userData: { name: string }) {
    return this.request<ApiResponse<User>>('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  // Task endpoints
  async getTasks() {
    return this.request<ApiResponse<Task[]>>('/tasks');
  }

  async createTask(taskData: { title: string; description?: string }) {
    return this.request<ApiResponse<Task>>('/tasks', {
      method: 'POST',
      body: JSON.stringify(taskData),
    });
  }

  async updateTask(id: number, taskData: { title?: string; description?: string; completed?: boolean }) {
    return this.request<ApiResponse<Task>>(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(taskData),
    });
  }

  async deleteTask(id: number) {
    return this.request<ApiResponse<null>>(`/tasks/${id}`, {
      method: 'DELETE',
    });
  }
}

export const api = new ApiClient();