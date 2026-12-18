
const ProgressBadge = ({progress}) => {
    const progressStatus = {
        "Pending": 'bg-[var(--color-red-600)]',
        "In Progress": 'bg-[var(--color-yellow-400)]',
        "Resolved": 'bg-[var(--color-green-600)]',
    }
  return (
    <div className={`w-[80px] text-center px-2 border rounded-2xl ${progressStatus[progress]} text-white text-sm`}>
      {progress}
    </div>
  )
}

export default ProgressBadge
