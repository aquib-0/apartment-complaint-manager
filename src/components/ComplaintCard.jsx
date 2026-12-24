// import PriorityBadge from "./PriorityBadge"
// import ProgressBadge from "./ProgressBadge"

// const ComplaintCard = ({ticketHeader, description, createdAt, priority, progress, category}) => {
//   return (
//     <div className="w-full px-4 py-2 flex flex-col-reverse md:flex-row bg-white rounded-xl">
//       <div className="w-full md:w-[90%] flex flex-col px-1">
//         <h3 className="text-lg">{category}</h3>
//         <p className="font-bold text-(--text-h)">{ticketHeader}</p>
//         <p>{description}</p>
//         <p className="text-(--social-bg)">{createdAt}</p>
//       </div>
//       <div className="w-full md:w-[15%] flex flex-row md:flex-col justify-between md:justify-evenly py-2">
//         <ProgressBadge progress={progress} />
//         <PriorityBadge priority={priority} />
//       </div>
//     </div>
//   )
// }

// export default ComplaintCard



import { useState } from "react";
import { useComplaint } from "../hooks/useComplaint";
import PriorityBadge from "./PriorityBadge";
import ProgressBadge from "./ProgressBadge";

const ComplaintCard = ({
  _id,
  ticketHeader,
  description,
  createdAt,
  priority,
  progress,
  category,
  isAdmin
}) => {
  const [isEditing, setIsEditing] = useState(false);

  const [editedProgress, setEditedProgress] = useState(progress);
  const [editedPriority, setEditedPriority] = useState(priority);

  const { updateComplaint, loading } = useComplaint();

  const handleCancel = () => {
    setEditedProgress(progress);
    setEditedPriority(priority);
    setIsEditing(false);
  };

  const handleSave = async () => {
    const result = await updateComplaint({ priority: editedPriority, progress: editedProgress, complaintId: _id});

    if (result) {
      setIsEditing(false);
    }
  };

  return (
    <div className="w-full px-4 py-3 flex flex-col md:flex-row bg-white rounded-xl gap-4">

      <div className="w-full md:w-[85%] flex flex-col px-1">
        <h3 className="text-lg">{category}</h3>

        <p className="font-bold text-(--text-h)">
          {ticketHeader}
        </p>

        <p>{description}</p>

        <p className="text-(--social-bg)">
          {createdAt}
        </p>
      </div>

      <div className="w-full md:w-[15%] flex flex-col justify-evenly gap-3">

        {!isEditing ? (
          <>
            <ProgressBadge progress={progress} />
            <PriorityBadge priority={priority} />

            {isAdmin && (
              <button
                onClick={() => setIsEditing(true)}
                className="px-3 py-1 rounded-lg bg-blue-600 text-white"
              >
                Edit
              </button>
            )}
          </>
        ) : (
          <>
            <select
              value={editedProgress}
              onChange={(e) => setEditedProgress(e.target.value)}
              className="border rounded-lg p-2"
            >
              <option value="Pending">Pending</option>
              <option value="In progress">In progress</option>
              <option value="Resolved">Resolved</option>
            </select>

            <select
              value={editedPriority}
              onChange={(e) => setEditedPriority(e.target.value)}
              className="border rounded-lg p-2"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            <div className="flex gap-2">
              <button
                onClick={handleSave}
                className="px-3 py-1 bg-green-600 text-white rounded-lg"
              >
                {loading? "loading..." : "Save"}
              </button>

              <button
                onClick={handleCancel}
                className="px-3 py-1 bg-gray-400 text-white rounded-lg"
              >
                Cancel
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default ComplaintCard;
