import { useEffect } from "react"
import NumberCard from "../../components/NumberCard"
import PieLabelColorsExample from "../../components/PieLabelColorsExample"
import { useComplaint } from "../../hooks/useComplaint"

const AdminDashboard = () => {
  const {allComplaints, getAllComplaints, loading,
            pendingComplaints,
            inProgressComplaints,
            resolvedComplaints,
            overdueComplaints} = useComplaint();
  useEffect(()=>{
    async function fetchAllComplaints()
    {
      await getAllComplaints();
    };
    fetchAllComplaints();
  }, []);

  return (
    <div className="flex flex-1 flex-col justify-start items-center gap-y-2 bg-(--bg) px-4 py-8 overflow-y-scroll">
      <div className="w-full flex justify-start items-center bg-white p-2 rounded-2xl">
        <h2>Work Summary</h2>
      </div>
      <div className="w-full flex flex-wrap p-3 bg-white rounded-2xl items-center justify-center gap-x-2 gap-y-2">
        <NumberCard header={loading? "...": "Total"} number={allComplaints.length} />
        <NumberCard header={loading? "...":"Pending"} number={pendingComplaints()} />
        <NumberCard header={loading? "...":"In Progress"} number={inProgressComplaints()} />
        <NumberCard header={loading? "...":"Resolved"} number={resolvedComplaints()} />
        <NumberCard header={loading? "...":"Overdue"} number={overdueComplaints()} />
      </div>
      <div className="w-full">
        <PieLabelColorsExample />
      </div>
    </div>
  )
}

export default AdminDashboard
