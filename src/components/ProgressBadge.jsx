
const ProgressBadge = ({progress}) => {
    const progressStatus = {
        "Pending": 'bg-[var(--color-red-600)]',
        "In progress": 'bg-[var(--color-orange-400)]',
        "Resolved": 'bg-[var(--color-green-600)]',
    }
  return (
    <div className={`w-[80px] md:w-full text-center px-2 border rounded-2xl ${progressStatus[progress]} text-white text-sm pointer-events-none`}>
      {progress}
    </div>
  )
}

export default ProgressBadge
