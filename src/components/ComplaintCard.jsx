import PriorityBadge from "./PriorityBadge"
import ProgressBadge from "./ProgressBadge"

const ComplaintCard = ({ticketHeader, description, createdAt, priority, progress, category}) => {
  return (
    <div className="w-full h-auto px-4 py-2 flex flex-col-reverse md:flex-row bg-white rounded-xl">
      <div className="w-full md:w-[90%] flex flex-col px-1">
        <h3 className="text-lg">{category}</h3>
        <p className="font-bold text-(--text-h)">{ticketHeader}</p>
        <p>{description}</p>
        <p className="text-(--social-bg)">{createdAt}</p>
      </div>
      <div className="w-full md:w-[15%] h-full flex flex-row md:flex-col justify-between md:justify-evenly py-2">
        {/* <button className="border rounded-xl bg-(--primary) px-2 text-(--bg)" disabled>{progress}</button> */}
        <ProgressBadge progress={progress} />
        {
          progress === "Resolved"? (<></>):(<PriorityBadge priority={priority} />)
        }
      </div>
    </div>
  )
}

export default ComplaintCard
