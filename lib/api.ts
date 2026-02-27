const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export interface Asset {
  id?: number;
  name: string;
  category: string;
  description: string;
  status: 'ACTIVE' | 'MAINTENANCE' | 'RETIRED';
  purchasePrice: number;
  location: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  username: string | null;
}

// Auth API
export const authApi = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(credentials),
    });
    if (!res.ok) throw new Error('Login failed');
    return res.json();
  },

  logout: async (): Promise<void> => {
    const res = await fetch(`${API_URL}/api/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });
    if (!res.ok) {
      console.error('Logout failed, but continuing...');
    }
  },

  getCurrentUser: async (): Promise<string> => {
    const res = await fetch(`${API_URL}/api/auth/me`, {
      credentials: 'include',
    });
    if (!res.ok) throw new Error('Not authenticated');
    return res.text();
  },
};

// Asset API
export const assetApi = {
  getAll: async (): Promise<Asset[]> => {
    const res = await fetch(`${API_URL}/api/assets`, {
      credentials: 'include',
    });
    if (!res.ok) throw new Error('Failed to fetch assets');
    return res.json();
  },

  getById: async (id: number): Promise<Asset> => {
    const res = await fetch(`${API_URL}/api/assets/${id}`, {
      credentials: 'include',
    });
    if (!res.ok) throw new Error('Failed to fetch asset');
    return res.json();
  },

  create: async (asset: Asset): Promise<Asset> => {
    const res = await fetch(`${API_URL}/api/assets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(asset),
    });
    if (!res.ok) throw new Error('Failed to create asset');
    return res.json();
  },

  update: async (id: number, asset: Asset): Promise<Asset> => {
    const res = await fetch(`${API_URL}/api/assets/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(asset),
    });
    if (!res.ok) throw new Error('Failed to update asset');
    return res.json();
  },

  delete: async (id: number): Promise<void> => {
    const res = await fetch(`${API_URL}/api/assets/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    if (!res.ok) throw new Error('Failed to delete asset');
  },
};
