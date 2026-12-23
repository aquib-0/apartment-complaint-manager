
const PriorityBadge = ({priority}) => {
    const badgeColor={
        "High": 'bg-(--color-red-600)',
        "Medium": 'bg-(--color-orange-500)',
        "Low": 'bg-(--color-yellow-500)'
    };

    // const priorityClass = badgeColor.priority;
  return (
    <div className={`w-[80px] md:w-full text-center px-2 border rounded-2xl ${badgeColor[priority]} text-white text-sm`}>
      {priority}
    </div>
  )
}

export default PriorityBadge
