import { useState } from "react";
import { ComplaintContext } from "./ComplaintContext";
import { api } from "../api/apiClient";

export function ComplaintProvider({children}){
    const [myComplaints, setMyComplaints] = useState([]);
    const [loading, setLoading] = useState(false);
    const getMyComplaints = async(submittedBy)=>{
        setLoading(true);
        const data = await api.post('/complaint/user', {submittedBy});
        console.log("Data recieved in complaint provider: ", data.complaints);
        setMyComplaints(data.complaints);
        setLoading(false);
    }
    return (
        <ComplaintContext.Provider value={{myComplaints, getMyComplaints, loading}}>
            {children}
        </ComplaintContext.Provider>
    )
}