import { useAuth } from "../hooks/useAuth";
import { useNavbar } from "../hooks/useNavbar";
import { useNavigate } from "react-router-dom";
// import { useState } from "react";
// import { RxHamburgerMenu } from "react-icons/rx";
import { LuLayoutDashboard } from "react-icons/lu";
import { IoIosHelpCircleOutline } from "react-icons/io";
import { IoMdContact } from "react-icons/io";
import { IoLogOutOutline } from "react-icons/io5";

const Navbar = () => {
  const {isOpen, setIsOpen} = useNavbar();
  // const [isOpen, setIsOpen] = useState(true);
  const {logout, user} = useAuth();
  const navigate = useNavigate();
  return (
      user.role === 'resident'? (<div className={`transition-[transform, width] duration-200 ease-in-out md:translate-none ${isOpen? 'translate-x-0 md:w-[280px]' : '-translate-x-full md:w-[60px]'} h-full flex flex-col justify-start items-center gap-y-4 p-4 md:p-4 rounded-xl bg-(--primary) md:relative absolute left-0 z-20`}>
      {
        isOpen && (<h3 className="text-(--bg) text-lg font-bold mt-8">Easterlia Co. Housing Society</h3>)
      }
      <div className={`w-full h-full text-(--bg) flex flex-col gap-y-3 justify-start items-center ${isOpen? 'mt-10' : 'mt-29'}`}>
        <button onClick={()=> {setIsOpen(false); navigate('/dashboard')}} className="w-full rounded-2xl text-start flex items-center gap-x-4"><span><LuLayoutDashboard size={isOpen? 24 : 24} /></span> {isOpen && "Dashboard"}</button>
        <button onClick={()=> {setIsOpen(false); navigate('/help')}} className="w-full rounded-2xl text-start flex items-center gap-x-4"><span><IoIosHelpCircleOutline size={isOpen? 24 : 24} /></span> {isOpen && "Help"}</button>
        <button onClick={()=> {setIsOpen(false); navigate('/contact')}} className="w-full rounded-2xl text-start flex items-center gap-x-4"><span><IoMdContact size={isOpen? 24 : 24} /></span> {isOpen && "Contact Us"}</button>
        <button onClick={logout} className="w-full rounded-2xl text-start flex items-center gap-x-4"><span><IoLogOutOutline size={isOpen? 24 : 24} /></span> {isOpen && "Logout"}</button>
      </div>
    </div>)
    : 
    (<div className={`transition-[transform, width] duration-200 ease-in-out md:translate-none ${isOpen? 'translate-x-0 md:w-[280px]' : '-translate-x-full md:w-[60px]'} h-full flex flex-col justify-start items-center gap-y-4 p-4 md:p-4 rounded-xl bg-(--primary) md:relative absolute left-0 z-20`}>
      {
        isOpen && (<h3 className="text-(--bg) text-lg font-bold mt-8">Easterlia Co. Housing Society</h3>)
      }
      <div className={`w-full h-full text-(--bg) flex flex-col gap-y-3 justify-start items-center ${isOpen? 'mt-10' : 'mt-29'}`}>
        <button onClick={()=> {setIsOpen(false); navigate('/admin')}} className="w-full rounded-2xl text-start flex items-center gap-x-4"><span><LuLayoutDashboard size={isOpen? 24 : 24} /></span> {isOpen && "Dashboard"}</button>
        <button onClick={()=> {setIsOpen(false); navigate('/complaints')}} className="w-full rounded-2xl text-start flex items-center gap-x-4"><span><IoIosHelpCircleOutline size={isOpen? 24 : 24} /></span> {isOpen && "Complaints"}</button>
        {/* <button onClick={()=> {setIsOpen(false); navigate('/contact')}} className="w-full rounded-2xl text-start flex items-center gap-x-4"><span><IoMdContact size={isOpen? 24 : 24} /></span> {isOpen && "Contact Us"}</button> */}
        <button onClick={logout} className="w-full rounded-2xl text-start flex items-center gap-x-4"><span><IoLogOutOutline size={isOpen? 24 : 24} /></span> {isOpen && "Logout"}</button>
      </div>
    </div>)
  )
}

export default Navbar