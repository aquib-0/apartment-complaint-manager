import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthProvider.jsx'
import { NavbarProvider } from './context/NavbarProvider.jsx'
import {GoogleOAuthProvider} from '@react-oauth/google';
import { ComplaintProvider } from './context/ComplaintProvider.jsx'

const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={clientId}>
      <BrowserRouter>
        <AuthProvider>
          <ComplaintProvider>
            <NavbarProvider>
              <App />
            </NavbarProvider>
          </ComplaintProvider>
        </AuthProvider>
      </BrowserRouter>
    </GoogleOAuthProvider>
  </StrictMode>,
)
