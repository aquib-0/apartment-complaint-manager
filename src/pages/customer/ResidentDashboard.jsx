import { useNavigate } from "react-router-dom";
import NumberCard from "../../components/NumberCard";
import ComplaintCard from "../../components/ComplaintCard";
import { useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useComplaint } from "../../hooks/useComplaint";

const ResidentDashboard = () => {
  const navigate = useNavigate();
  const {user} = useAuth();
  const submittedBy = user.id;
  const {myComplaints, loading, getMyComplaints} = useComplaint();
  useEffect(()=>{
    async function fetchMyComplaints(){
    await getMyComplaints(submittedBy);
    // console.log("Complaints recieved: ", myComplaints);
    };
    fetchMyComplaints();
  }, []);
  const openRequests = ()=>{
    let count=0;
    myComplaints.forEach((element)=>{
      if(element.progress == "In progress")
      {
        count=count+1;
      }
    });
    return count;
  };

  const pendingRequests = ()=>{
    let count=0;
    myComplaints.forEach((element)=>{
      if(element.progress == "Pending")
      {
        count=count+1;
      }
    });
    return count;
  };

  const resolvedRequests = ()=>{
    let count=0;
    myComplaints.forEach((element)=>{
      if(element.progress == "Resolved")
      {
        count=count+1;
      }
    });
    return count;
  }

  return (
      <div className="flex flex-1 flex-col sm:p-12 overflow-y-scroll py-10">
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
          <NumberCard header={'Total Requests'} number={myComplaints.length} />
          <NumberCard header={'Open'} number={openRequests()} />
          <NumberCard header={'Pending'} number={pendingRequests()} />
          <NumberCard header={'Resolved'} number={resolvedRequests()} />
        </div>


        <div className="flex flex-col gap-y-3 mt-3 px-4">
          <h2 className="text-(--text-h)">Open Requests</h2>
          {/* <ComplaintCard 
          ticketHeader={'Leaky Faucet'} 
          description={'A leaky faucet drops water steadily wasting water and creating a soft, persistant prickling sound. Moisture gathers around the faucet, leaving small puddles or mineral stains on the faucet.'}
          createdAt={'11/12/2025'}
          priority={'Low'}
          progress={'Pending'}
          category={'Electrical'}
          /> */}
          {
            myComplaints.length !=0? (
              myComplaints.map((complaint)=>{
              return (
                <ComplaintCard 
                key={complaint._id}
                _id={complaint._id}
                ticketHeader={complaint.ticketHeader}
                description={complaint.description}
                createdAt={complaint.createdAt}
                priority={complaint.priority}
                progress={complaint.progress}
                category={complaint.category}
                isAdmin={false}
                />
              )
            })
            ):(
              <div className="w-full h-[10vh] flex justify-center items-center">
                {
                  loading? (<h3>Loading your complaints...</h3>):(<h3>You have no open requests</h3>)
                }
              </div>
            )
          }
        </div>
      </div>
  )
}

export default ResidentDashboard
