import { useNavigate } from "react-router-dom";
import NumberCard from "../../components/NumberCard";
import ComplaintCard from "../../components/ComplaintCard";

const ResidentDashboard = () => {
  const navigate = useNavigate();
  return (
      <div className="flex flex-1 flex-col sm:p-12 overflow-y-scroll py-20">
        <div className="px-4 py-2 flex flex-1 flex-col md:flex-row md:justify-between items-start md:items-center gap-y-2 border-b border-(--social-bg)">
          <div className="flex flex-col">
            <h2 className="text-(--text-h)">Maintainance Requests</h2>
            <p>Submit and track maintanance requests</p>
          </div>
          <div className="flex justify-center items-center">
            <button onClick={()=> navigate('/complaint')} className="border px-3 py-2 rounded-lg bg-(--primary) text-white">+ Add new request</button>
          </div>
        </div>

        <div className="flex flex-1 md:flex-row flex-wrap justify-center md:justify-between items-center gap-x-3 mt-2 p-4 gap-y-2 mb-4 border-b border-(--social-bg)">
          <NumberCard header={'Total Requests'} number={2} />
          <NumberCard header={'Open'} number={1} />
          <NumberCard header={'Overdue'} number={0} />
          <NumberCard header={'Closed'} number={1} />
        </div>


        <div className="flex flex-col gap-y-3 mt-3 px-4">
          <h2 className="text-(--text-h)">Open Requests</h2>
          <ComplaintCard 
          ticketHeader={'Leaky Faucet'} 
          description={'A leaky faucet drops water steadily wasting water and creating a soft, persistant prickling sound. Moisture gathers around the faucet, leaving small puddles or mineral stains on the faucet.'}
          createdAt={'11/12/2025'}
          priority={'Low'}
          progress={'Pending'}
          />
        </div>
      </div>
  )
}

export default ResidentDashboard
