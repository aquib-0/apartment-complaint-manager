import { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { api } from '../api/apiClient';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const data = await api.get('/auth/me');
        setUser(data.user);
      } catch {
        localStorage.removeItem('token');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    const data = await api.post('/auth/login', { email, password });
    localStorage.setItem('token', data.token);
    setUser(data.user);
    setLoading(false);
    // console.log("authProvider user data: ", data.user);
    return data.user;
  };

  const googleLogin = async(credentialResponse)=>{
    try{
      setLoading(true);
      const data = await api.post('/auth/google', {credential: credentialResponse.credential});

      // Store token & update auth context just like your normal login
      localStorage.setItem('token', data.token);
      console.log('Logged in user:', data.user);
      setLoading(false);
      // e.g., navigate('/dashboard');
    } catch(error){
      console.error('Google login failed', error.message);
    }
  }

  const register = async (name, email, phone, password, address) => {
    setLoading(true);
    const data = await api.post('/auth/register', { name, email, phone, password, address });
    localStorage.setItem('token', data.token);
    setUser(data.user);
    setLoading(false);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, googleLogin, register, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}