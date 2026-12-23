import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"
import {GoogleLogin} from '@react-oauth/google'
import { api } from "../api/apiClient"
import '../App.css'

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);
  const { login, setUser, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const loggedInUser = await login(email, password);
      // Redirect based on role
      navigate(loggedInUser.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGoogleSuccess = async(credentialResponse)=>{
    try{
      setGoogleLoading(true);
      const data = await api.post('/auth/google', {credential: credentialResponse.credential});

      // Store token & update auth context just like your normal login
      localStorage.setItem('token', data.token);
      setUser(data.user);
      setGoogleLoading(false);
      console.log('Logged in user:', data.user);
      navigate('/dashboard', {replace: true});
    } catch(error){
      setGoogleLoading(false);
      console.error('Google login failed', error.response?.data || error.message);
    }
  }

  return (
    <div className="max-w-[350px] w-[90%] md:w-[350px] h-auto flex flex-col">
      <h2 className="text-white md:text-(--text-h)">Sign In</h2>
      <p className="text-white md:text-(--text-h)">Sign in to your account</p>
      <div className="mb-2">
        <GoogleLogin
        onSuccess={handleGoogleSuccess}
        onError={()=> console.log('Error in google login')}
        size="medium"
        shape="pill"
        width={100}
        />
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col rounded-xl p-4 bg-white gap-y-4">
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <div className="flex flex-col">
          <label htmlFor="email">Email address</label>
          <input className="border rounded-lg px-3 py-2" type="email" id="email" placeholder="abc@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="flex flex-col">
          <label htmlFor="password">Password</label>
          <input className="border rounded-lg px-3 py-2" type="password" id="password" placeholder="ab***c" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <div className="flex flex-col">
          <a className="underline text-[16px] text-(--primary)" href="#">Forgot password?</a>
          <button className="px-3 py-2 rounded-lg bg-(--primary) text-white" type="submit">{loading || googleLoading? 'loading...':'Sign In'}</button>
        </div>
      </form>
      <p className="text-(--text-h) self-center">Don't have an account? <a className="text-[16px] text-white md:text-(--primary)" href="/register">Register here</a></p>
    </div>
  );
}

export default LoginForm