import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/apiClient";

import { IoBulbOutline } from "react-icons/io5";
import { FaShower } from "react-icons/fa6";
import { PiCoffee } from "react-icons/pi";
import { LuWashingMachine } from "react-icons/lu";
import { CiMenuKebab } from "react-icons/ci";
import { TbAirConditioning } from "react-icons/tb";
import { FaFire } from "react-icons/fa";


const ComplaintForm = () => {
    const navigate = useNavigate();
    const [ticketHeader, setTicketHeader] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const handleSubmit = async(e)=>{
        e.preventDefault();
        try{
            const formData = {ticketHeader, description, category};
            const data = await api.post('/complaint/new', formData);
            console.log("Submitted complaint: ", data.complaint);
            navigate('/dashboard');
        } catch(error)
        {
            console.log("Error: ", error.message);
        }
    };
  return (
    <div className='w-full h-auto bg-white rounded-xl flex flex-col md:flex-row'>
        <form onSubmit={handleSubmit} className="w-full md:w-[48%] h-full flex flex-col py-2 px-4 gap-y-2">
            <div className="flex flex-col">
                <label htmlFor="ticket-title" className="font-bold">Ticket Title</label>
                <input type="text" id="ticket-title" placeholder="Enter ticket title" className="border px-3 py-1 rounded-lg" value={ticketHeader} onChange={(e)=> setTicketHeader(e.target.value)} />
            </div>
            <div className="flex flex-col">
                <label htmlFor="description" className="font-bold">Description</label>
                <input type="text" id="description" placeholder="Enter a description" className="border px-3 py-1 rounded-lg" value={description} onChange={(e)=> setDescription(e.target.value)} />
            </div>
            <div className="flex flex-col">
                <label htmlFor="category" className="font-bold">Category</label>
                <div className="flex gap-2 py-2 flex-wrap">
                    <label className="relative flex items-center justify-center hover:cursor-pointer select-none w-20 h-20">
                        <input type="radio" name="category" value='Electrical' className="appearance-none w-full h-full rounded-lg border-2 border-(--bg) checked:border-yellow-300 checked:bg-yellow-100 transition-all cursor-pointer" onChange={(e)=> setCategory(e.target.value)} />
                        <div className="pointer-events-none flex flex-col absolute inset-0 justify-center items-center gap-y-2">
                            <IoBulbOutline size={32} />
                            <h3 className="text-xs">Electrical</h3>
                        </div>
                    </label>

                    <label className="relative flex items-center justify-center cursor-pointer select-none w-20 h-20">
                        <input type="radio" name="category" value='Plumbing' class="appearance-none w-full h-full rounded-lg border-2 border-(--bg) checked:border-yellow-300 checked:bg-yellow-100 transition-all cursor-pointer" onChange={(e)=> setCategory(e.target.value)} />
                        <div className="flex flex-col absolute justify-center items-center gap-y-2">
                            <FaShower class="pointer-events-none" size={32} />
                            <h3 className="text-xs">Plumbing</h3>
                        </div>
                    </label>
                    
                    <label className="relative flex items-center justify-center cursor-pointer select-none w-20 h-20">
                        <input type="radio" name="category" value='AC' class="appearance-none w-full h-full rounded-lg border-2 border-(--bg) checked:border-yellow-300 checked:bg-yellow-100 transition-all cursor-pointer" onChange={(e)=> setCategory(e.target.value)} />
                        <div className="flex flex-col absolute justify-center items-center gap-y-2">
                            <TbAirConditioning class="pointer-events-none" size={32} />
                            <h3 className="text-xs">A/C</h3>
                        </div>
                    </label>

                    <label className="relative flex items-center justify-center cursor-pointer w-20 h-20">
                        <input type="radio" name="category" value='Heat' class="appearance-none w-full h-full rounded-lg border-2 border-(--bg) checked:border-yellow-300 checked:bg-yellow-100 transition-all cursor-pointer" onChange={(e)=> setCategory(e.target.value)} />
                        <div className="flex flex-col absolute justify-center items-center gap-y-2">
                            <FaFire class="pointer-events-none" size={32} />
                            <h3 className="text-xs">Heat</h3>
                        </div>
                    </label>

                    <label className="relative flex items-center justify-center cursor-pointer w-20 h-20">
                        <input type="radio" name="category" value='Kitchen' class="appearance-none w-full h-full rounded-lg border-2 border-(--bg) checked:border-yellow-300 checked:bg-yellow-100 transition-all cursor-pointer" onChange={(e)=> setCategory(e.target.value)} />
                        <div className="flex flex-col absolute justify-center items-center gap-y-2">
                            <PiCoffee class="pointer-events-none" size={32} />
                            <h3 className="text-xs">Kitchen</h3>
                        </div>
                    </label>
                    
                    <label className="relative flex items-center justify-center cursor-pointer w-20 h-20">
                        <input type="radio" name="category" value='Appliance' class="appearance-none w-full h-full rounded-lg border-2 border-(--bg) checked:border-yellow-300 checked:bg-yellow-100 transition-all cursor-pointer" onChange={(e)=> setCategory(e.target.value)} />
                        <div className="flex flex-col absolute justify-center items-center gap-y-2">
                            <LuWashingMachine class="pointer-events-none" size={32} />
                            <h3 className="text-xs">Appliance</h3>
                        </div>
                    </label>
                    
                    <label className="relative flex items-center justify-center cursor-pointer w-20 h-20">
                        <input type="radio" name="category" value='Other' class="appearance-none w-full h-full rounded-lg border-2 border-(--bg) checked:border-yellow-300 checked:bg-yellow-100 transition-all cursor-pointer" onChange={(e)=> setCategory(e.target.value)} />
                        <div className="flex flex-col absolute justify-center items-center gap-y-2">
                            <CiMenuKebab class="pointer-events-none" size={32} />
                            <h3 className="text-xs">Other</h3>
                        </div>
                    </label>
                </div>
            </div>
            <div className="flex flex-col sm:flex-row fixed bottom-10 right-10 gap-y-2 gap-x-2">
                <button type="reset" onClick={()=>{setTicketHeader(""); setDescription(""); navigate('/dashboard');}} className="w-[200px] px-3 py-2 rounded-xl bg-white text-(--primary) border border-(--primary)">Cancel</button>
                <button type="submit" className="w-[200px] px-3 py-2 rounded-xl bg-(--primary) text-white">Submit</button>
            </div>
        </form>
        <div className="w-[80%] md:h-[80%] md:w-0 self-center border border-(--bg)"></div>
        <div className="w-full h-[50vh] md:w-[48%] md:h-auto flex justify-center items-center">
            <p>Space for image integration</p>
        </div>
    </div>
  )
}

export default ComplaintForm