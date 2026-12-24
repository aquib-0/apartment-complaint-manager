import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { useNavbar } from './hooks/useNavbar';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Unauthorized from './components/Unauthorized';

// Public Pages
import Home from './pages/public/Home';

// Customer Pages
import CustomerDashboard from './pages/customer/ResidentDashboard';
import Help from './pages/customer/Help';
import ContactUs from './pages/customer/ContactUs';
import NewRequest from './pages/customer/NewRequest';

//Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import Complaints from './pages/admin/Complaints';

//icons
import { RxHamburgerMenu } from "react-icons/rx";

function App() {
  const {user} = useAuth();
  const {isOpen, setIsOpen} = useNavbar();
  return (
    <>
      {/* <Navbar /> */}
      <main className='w-screen h-screen flex overflow-hidden'>
        {
          user !=null? (
          <>
          <Navbar />
          <button onClick={()=>{setIsOpen(!isOpen)}} className="absolute top-2 left-4 z-20"><RxHamburgerMenu size={24} className={`${isOpen? 'text-white' : 'text-(--text)'}`} /></button>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Home />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* Customer Routes */}
            <Route element={<ProtectedRoute allowedRoles={['resident']} />}>
              <Route path="/dashboard" element={<CustomerDashboard />} />
              <Route path="/help" element={<Help />} />
              <Route path="/contact" element={<ContactUs />} />
              <Route path="/complaint" element={<NewRequest />} />
            </Route>

            {/* Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/complaints" element={<Complaints />} />
            </Route>

            {/* Shared Authenticated Routes (Both Roles) */}
            {/* <Route element={<ProtectedRoute allowedRoles={['customer', 'admin']} />}>
              <Route path="/profile" element={<Profile />} />
            </Route> */}

            {/* Catch-all 404 */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          </>
          ) : (
            <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Home />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* Customer Routes */}
          <Route element={<ProtectedRoute allowedRoles={['resident']} />}>
            <Route path="/dashboard" element={<CustomerDashboard />} />
            <Route path="/help" element={<Help />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/complaint" element={<NewRequest />} />
          </Route>

          {/* Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>

          {/* Shared Authenticated Routes (Both Roles) */}
          {/* <Route element={<ProtectedRoute allowedRoles={['customer', 'admin']} />}>
            <Route path="/profile" element={<Profile />} />
          </Route> */}

          {/* Catch-all 404 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
          )
        }
      </main>
    </>
  );
}

export default App;