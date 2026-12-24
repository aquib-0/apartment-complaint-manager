import { useEffect } from "react";
import { useComplaint } from "../../hooks/useComplaint";
import ComplaintCard from "../../components/ComplaintCard";

const Complaints = () => {
    const {loading, allComplaints, getAllComplaints} = useComplaint();
    useEffect(()=>{
      const getComplaints= async()=>{
          await getAllComplaints();
      };
      getComplaints();
    }, []);
  return (
    <div className={`flex flex-1 flex-col items-start px-4 py-8 gap-y-4 overflow-y-scroll`}>
      {
        loading? (<p className="">Loading complaints...</p>)
        :
        // (<div className="w-full h-auto flex flex-col items-start justify-center gap-y-2 pt-40 border">
        (
        <>
            <h3 className="">All Complaints</h3>
            {
                allComplaints.map((complaint)=>{
                    return <ComplaintCard
                      key={complaint._id}
                      _id={complaint._id}
                      ticketHeader={complaint.ticketHeader} 
                      description={complaint.description} 
                      createdAt={complaint.createdAt}
                      priority={complaint.priority}
                      progress={complaint.progress}
                      category={complaint.category}
                      isAdmin={true}
                      /> 
                })
            }
        </>)
      }
    </div>
  )
}

export default Complaints
