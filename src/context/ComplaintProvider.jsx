import { useState } from "react";
import { ComplaintContext } from "./ComplaintContext";
import { api } from "../api/apiClient";

export function ComplaintProvider({children}){
    const PRIORITIES = ["Low", "Medium", "High"];
    const PROGRESS = ["Pending", "In progress", "Resolved"];
    const [myComplaints, setMyComplaints] = useState([]);
    const [allComplaints, setAllComplaints] = useState([]);
    const [priorityContext, setPriorityContext] = useState("");
    const [progressContext, setProgressContext] = useState("");
    const [loading, setLoading] = useState(false);
    const getMyComplaints = async(submittedBy)=>{
        setLoading(true);
        const data = await api.post('/complaint/user', {submittedBy});
        console.log("Data recieved in complaint provider: ", data.complaints);
        setMyComplaints(data.complaints);
        setLoading(false);
    };

    const getAllComplaints = async()=>{
        setLoading(true);
        try{
            const data = await api.get('/complaint/all');
            setAllComplaints(data.complaints);
            setLoading(false);
        } catch(error){
            console.log("Error: ", error.message)
        }
    };

    const updateComplaint = async({priority, progress, complaintId})=>{
        try{
            setLoading(true);
            const data = await api.patch('/complaint/update', {priority, progress, complaintId});
            console.log(data.complaint);
            setLoading(false);
            return data.complaint;
        } catch(error){
            console.log("Error: ", error.message);
        }
    };

    function isOlderThanDays(createdAt, days){
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(createdAt);
        if (!match) return false;

        const [, year, month, day] = match.map(Number);
        const createdUtcMs = Date.UTC(year, month - 1, day);

        const now = new Date();
        const todayUtcMs = Date.UTC(
            now.getUTCFullYear(),
            now.getUTCMonth(),
            now.getUTCDate()
        );
        const msPerDay = 24 * 60 * 60 * 1000;
        const ageInDays = (todayUtcMs - createdUtcMs) / msPerDay;

        return ageInDays > days;
    };

    const pendingComplaints = ()=>{
    let count = 0;
    allComplaints.forEach((complaint)=>{
      if(complaint.progress === "Pending")
      {
        count = count+1;
      }
    });
    return count
  };

  const inProgressComplaints = ()=>{
    let count = 0;
    allComplaints.forEach((complaint)=>{
      if(complaint.progress === "In progress")
      {
        count = count+1;
      }
    });
    return count
  };
  const resolvedComplaints = ()=>{
    let count = 0;
    allComplaints.forEach((complaint)=>{
      if(complaint.progress === "Resolved")
      {
        count = count+1;
      }
    });
    return count
  };

  const overdueComplaints = ()=>{
    let count = 0;
    allComplaints.forEach((complaint)=>{
      if(isOlderThanDays(complaint.createdAt, 7))
      {
        count = count+1;
      }
    });
    return count
  };

    return (
        <ComplaintContext.Provider value={{
            loading, 
            myComplaints, 
            getMyComplaints, 
            allComplaints, 
            getAllComplaints, 
            PRIORITIES,
            PROGRESS,
            priorityContext,
            progressContext,
            setPriorityContext,
            setProgressContext,
            updateComplaint,
            isOlderThanDays,
            pendingComplaints,
            inProgressComplaints,
            resolvedComplaints,
            overdueComplaints
        }}>
            {children}
        </ComplaintContext.Provider>
    )
}