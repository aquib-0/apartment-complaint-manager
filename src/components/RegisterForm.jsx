import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"
import '../App.css'

const RegisterForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [building, setBuilding] = useState('');
  const [floor, setFloor] = useState('');
  const [flat, setFlat] = useState('');
  const [error, setError] = useState('');
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      let address = {
        building: building,
        floor: floor,
        flat: flat
      };
      if(confirmPassword !== password)
      {
        console.log("Confirm password not same as password");
        window.alert('Confirm password must be same as password');
        return
      }
      const loggedInUser = await register(name, email, phone, password, address);
      // Redirect based on role
      navigate(loggedInUser.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="w-full md:w-auto md:h-auto flex flex-col">
      <h2 className="text-white md:text-(--text-h)">Create an account</h2>
      <p className="text-white md:text-(--text-h)">Create an account to use dashboard</p>
      <form onSubmit={handleSubmit} className="flex flex-col rounded-xl p-4 bg-white gap-y-4">
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <div className="flex flex-col md:flex-row md:gap-x-2">
          <div>
              <div className="flex flex-col">
                  <label htmlFor="email">Full name</label>
                  <input className="border rounded-lg px-3 py-2" type="text" id="name" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="flex flex-col">
                  <label htmlFor="email">Email address</label>
                  <input className="border rounded-lg px-3 py-2" type="email" id="email" placeholder="abc@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="flex flex-col">
                  <label htmlFor="phone">Phone number</label>
                  <input className="border rounded-lg px-3 py-2" type="text" id="phone" placeholder="6287..." value={phone} onChange={(e) => setPhone(e.target.value)} required />
              </div>
              <div className="flex flex-col">
                  <label htmlFor="password">Password</label>
                  <input className="border rounded-lg px-3 py-2" type="password" id="password" placeholder="ab***c" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <div className="flex flex-col">
                  <label htmlFor="confirm-password">Confirm password</label>
                  <input className="border rounded-lg px-3 py-2" type="text" id="confirm-password" placeholder="ab***c" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
              </div>
          </div>
          
          <div>
              <div className="flex flex-col">
                  <label htmlFor="building">Building no.</label>
                  <input className="border rounded-lg px-3 py-2" type="text" id="building" placeholder="A8" value={building} onChange={(e) => setBuilding(e.target.value)} required />
              </div>
              <div className="flex flex-col">
                  <label htmlFor="floor">Floor no.</label>
                  <input className="border rounded-lg px-3 py-2" type="text" id="floor" placeholder="3" value={floor} onChange={(e) => setFloor(e.target.value)} required />
              </div>
              <div className="flex flex-col">
                  <label htmlFor="flat">Flat no.</label>
                  <input className="border rounded-lg px-3 py-2" type="text" id="flat" placeholder="101" value={flat} onChange={(e) => setFlat(e.target.value)} required />
              </div>
          </div>
        </div>
        <div className="flex flex-col">
          <button className="px-3 py-2 rounded-lg bg-(--primary) text-white" type="submit">Create account</button>
        </div>
      </form>
      <p className="self-center text-(--text-h)">{loading? 'Registering...':'Already have an account?'} <a className="text-[16px] text-white md:text-(--primary)" href="/">SignIn here</a></p>
    </div>
  );
}

export default RegisterForm