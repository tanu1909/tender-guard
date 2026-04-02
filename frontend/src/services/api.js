const API_URL = '/api';

// Helper to handle fetch responses
const handleResponse = async (response) => {
    const data = await response.json();
    
    if (!response.ok) {
        // Return error with status code information
        const error = new Error(data.error || `HTTP ${response.status}`);
        error.status = response.status;
        error.data = data;
        throw error;
    }
    
    return data;
};

const api = {
    // Auth
    login: async (email, password) => {
        if (!email || !password) {
            throw new Error('Email and password are required');
        }
        
        if (!email.includes('@')) {
            throw new Error('Please enter a valid email address');
        }
        
        try {
            const res = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            
            return await handleResponse(res);
        } catch (err) {
            if (err.status === 401) {
                throw new Error('Invalid email or password');
            }
            if (err.status === 400) {
                throw new Error('Please provide both email and password');
            }
            throw err;
        }
    },
    register: async (data) => {
        if (!data.name || !data.email || !data.password) {
            throw new Error('Name, email, and password are required');
        }
        
        if (data.password.length < 6) {
            throw new Error('Password must be at least 6 characters');
        }
        
        if (!data.email.includes('@')) {
            throw new Error('Please enter a valid email address');
        }
        
        try {
            const res = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            
            return await handleResponse(res);
        } catch (err) {
            if (err.status === 400) {
                throw new Error(err.data?.error || 'Registration failed');
            }
            throw err;
        }
    },

    // Utilities to get auth headers
    getAuthHeaders: () => {
        const token = localStorage.getItem('token');
        return {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        };
    },

    // Tenders
    getTenders: async () => {
        const res = await fetch(`${API_URL}/tenders`);
        return await handleResponse(res);
    },
    getTender: async (id) => {
        const res = await fetch(`${API_URL}/tenders/${id}`);
        return await handleResponse(res);
    },
    createTender: async (data) => {
        const res = await fetch(`${API_URL}/tenders`, {
            method: 'POST',
            headers: api.getAuthHeaders(),
            body: JSON.stringify(data)
        });
        return await handleResponse(res);
    },
    updateTender: async (id, data) => {
        const res = await fetch(`${API_URL}/tenders/${id}`, {
            method: 'PUT',
            headers: api.getAuthHeaders(),
            body: JSON.stringify(data)
        });
        return await handleResponse(res);
    },

    // Bids
    getBids: async (tenderId) => {
        const res = await fetch(`${API_URL}/tenders/${tenderId}/bids`, {
            headers: api.getAuthHeaders()
        });
        return await handleResponse(res);
    },
    submitBid: async (tenderId, formData) => {
        const token = localStorage.getItem('token');
        const res = await fetch(`${API_URL}/tenders/${tenderId}/bids`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: formData
        });
        return await handleResponse(res);
    },

    // Stats
    getStats: async () => {
        const res = await fetch(`${API_URL}/stats`);
        return await handleResponse(res);
    },

    // Complaints
    getComplaints: async () => {
        const res = await fetch(`${API_URL}/complaints`);
        return await handleResponse(res);
    },
    submitComplaint: async (formData) => {
        const token = localStorage.getItem('token');
        const headers = token ? { 'Authorization': `Bearer ${token}` } : {};
        const res = await fetch(`${API_URL}/complaints`, {
            method: 'POST',
            headers,
            body: formData
        });
        return await handleResponse(res);
    }
};

export default api;
