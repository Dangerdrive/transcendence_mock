// Mock mode - simulates API responses
const MOCK_MODE = true;

const mockUsers = {
    'finn@ooo.com': {
        id: 1,
        email: 'finn@ooo.com',
        name: 'Finn Mertens',
        profile_picture: 'https://scontent.fcgh22-1.fna.fbcdn.net/v/t39.30808-6/305995090_632122068484799_8586342781366237259_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=1d70fc&_nc_eui2=AeFXBAcoqSE1RbsqBo-xaLWgbKWEyd41_9dspYTJ3jX_1zigRZBklxtWxQeHHcaxKRoasouRyf7Tlo4owK29I0WS&_nc_ohc=-jlKJmFwdh0Q7kNvwEU5JXV&_nc_oc=AdmTnGzhUgONUI0QZAmmVAQi8hubZ1Zh5vXspL0nlLRYDjWPDxZCUEOhBRx0TVHQ26Aez6mE-6M9C3hfT9p8mHe6&_nc_zt=23&_nc_ht=scontent.fcgh22-1.fna&_nc_gid=X4XDaAFfP67XCZUIEG7hhQ&_nc_ss=8&oh=00_AfsaYbS8YSdQ_mZtvul-iDQ66yqejG7p924GdN5lkc6pvg&oe=69A95CF8',
        password: 'password123'
    },
    'test@example.com': {
        id: 2,
        email: 'test@example.com',
        name: 'Test User',
        profile_picture: null,
        password: 'password123'
    }
};

const mockDashboardData = {
    balance: 12450.00,
    income: 3200.00,
    expenses: 1580.00,
    transactions: [
        {
            id: 1,
            recipient_email: 'maria.silva@example.com',
            amount: 1200.00,
            status: 'completed',
            created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: 2,
            recipient_email: 'joao.santos@example.com',
            amount: -350.00,
            status: 'completed',
            created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: 3,
            recipient_email: 'lucas.oliveira@example.com',
            amount: 2000.00,
            status: 'completed',
            created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: 4,
            recipient_email: 'ana.costa@example.com',
            amount: -780.00,
            status: 'pending',
            created_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: 5,
            recipient_email: 'pedro.lima@example.com',
            amount: -450.00,
            status: 'failed',
            created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
        }
    ]
};

const getHeaders = () => {
    const headers = {
        'Content-Type': 'application/json'
    };
    const token = localStorage.getItem('token');
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
};

const handleResponse = async (response) => {
    if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.hash = '/login';
            throw new Error('Unauthorized');
        }
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || errorData.message || 'Request failed');
    }
    return response.json();
};

const api = {
    login: async (email, password) => {
        if (MOCK_MODE) {
            // Simulate login delay
            await new Promise(resolve => setTimeout(resolve, 500));
            
            const user = mockUsers[email];
            if (!user || user.password !== password) {
                throw new Error('Invalid email or password');
            }
            
            const token = btoa(`${email}:${password}`);
            const userData = { ...user };
            delete userData.password;
            
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(userData));
            
            return { success: true, token, user: userData };
        }
    },

    register: async (username, email, password) => {
        if (MOCK_MODE) {
            // Simulate registration delay
            await new Promise(resolve => setTimeout(resolve, 500));
            
            if (mockUsers[email]) {
                throw new Error('Email already exists');
            }
            
            const newUser = {
                id: Object.keys(mockUsers).length + 1,
                email,
                name: username,
                profile_picture: null,
                password
            };
            
            mockUsers[email] = newUser;
            
            const token = btoa(`${email}:${password}`);
            const userData = { ...newUser };
            delete userData.password;
            
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(userData));
            
            return { success: true, token, user: userData };
        }
    },

    getProfile: async (userId) => {
        if (MOCK_MODE) {
            await new Promise(resolve => setTimeout(resolve, 300));
            const currentUser = api.getCurrentUser();
            if (!currentUser) throw new Error('Not authenticated');
            return currentUser;
        }
    },

    transfer: async (recipientEmail, amount) => {
        if (MOCK_MODE) {
            await new Promise(resolve => setTimeout(resolve, 500));
            const currentUser = api.getCurrentUser();
            if (!currentUser) throw new Error('Not authenticated');
            return {
                success: true,
                transaction: {
                    id: Date.now(),
                    from: currentUser.email,
                    to: recipientEmail,
                    amount,
                    timestamp: new Date().toISOString(),
                    status: 'completed'
                }
            };
        }
    },

    getTransactions: async () => {
        if (MOCK_MODE) {
            await new Promise(resolve => setTimeout(resolve, 300));
            const currentUser = api.getCurrentUser();
            if (!currentUser) throw new Error('Not authenticated');
            return mockDashboardData.transactions;
        }
    },

    getDashboard: async () => {
        if (MOCK_MODE) {
            await new Promise(resolve => setTimeout(resolve, 300));
            const currentUser = api.getCurrentUser();
            if (!currentUser) throw new Error('Not authenticated');
            return {
                balance: mockDashboardData.balance,
                income: mockDashboardData.income,
                expenses: mockDashboardData.expenses,
                transactions: mockDashboardData.transactions
            };
        }
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.hash = '/login';
    },

    getCurrentUser: () => {
        const userStr = localStorage.getItem('user');
        try {
            return userStr ? JSON.parse(userStr) : null;
        } catch {
            return null;
        }
    },

    updateProfile: async (name, profilePicture) => {
        if (MOCK_MODE) {
            await new Promise(resolve => setTimeout(resolve, 500));
            let profile_picture = null;

            if (profilePicture instanceof File) {
                profile_picture = await new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(reader.result);
                    reader.onerror = reject;
                    reader.readAsDataURL(profilePicture);
                });
            }

            const currentUser = api.getCurrentUser() || {};
            if (name !== undefined && name !== null) currentUser.name = name;
            if (profile_picture) currentUser.profile_picture = profile_picture;
            localStorage.setItem('user', JSON.stringify(currentUser));
            
            return { success: true, profile: currentUser };
        }
    },

    changeEmail: async (newEmail) => {
        if (MOCK_MODE) {
            await new Promise(resolve => setTimeout(resolve, 500));
            const currentUser = api.getCurrentUser() || {};
            currentUser.email = newEmail;
            localStorage.setItem('user', JSON.stringify(currentUser));
            return { success: true, message: 'Email updated successfully' };
        }
    },

    changePassword: async (currentPassword, newPassword) => {
        if (MOCK_MODE) {
            await new Promise(resolve => setTimeout(resolve, 500));
            const currentUser = api.getCurrentUser();
            if (!currentUser) throw new Error('Not authenticated');
            return { success: true, message: 'Password changed successfully' };
        }
    }
};

export default api;
