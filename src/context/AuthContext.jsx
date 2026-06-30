import { createContext, useContext, useEffect, useState } from 'react';
import { users } from '../data/users';

const AuthContext = createContext();

const MOCK_CURRENT_USER = {
  id: 'me',
  name: 'You',
  email: 'you@partnerhub.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CurrentUser',
  cover: 'https://picsum.photos/seed/me/800/200',
  bio: 'Tell people a bit about yourself...',
  location: 'Bengaluru, Karnataka',
  skills: ['Badminton', 'React', 'Yoga'],
  languages: ['English', 'Hindi'],
  rating: 4.7,
  reviewCount: 9,
  availability: 'Weekends',
  experience: 'Intermediate',
  verified: false,
  connections: 12,
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('partnerhub-user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('partnerhub-user', JSON.stringify(user));
    } else {
      localStorage.removeItem('partnerhub-user');
    }
  }, [user]);

  // Mock Firebase Auth methods
  const login = async (email, password) => {
    setLoading(true);
    await new Promise((res) => setTimeout(res, 900));
    setLoading(false);
    setUser({ ...MOCK_CURRENT_USER, email });
    return { success: true };
  };

  const loginWithGoogle = async () => {
    setLoading(true);
    await new Promise((res) => setTimeout(res, 900));
    setLoading(false);
    setUser({ ...MOCK_CURRENT_USER, email: 'you@gmail.com', name: 'Google User' });
    return { success: true };
  };

  const register = async (data) => {
    setLoading(true);
    await new Promise((res) => setTimeout(res, 900));
    setLoading(false);
    setUser({ ...MOCK_CURRENT_USER, ...data });
    return { success: true };
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (data) => {
    setUser((prev) => ({ ...prev, ...data }));
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, loginWithGoogle, register, logout, updateProfile, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
