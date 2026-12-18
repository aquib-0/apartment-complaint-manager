
const PriorityBadge = ({priority}) => {
    const badgeColor={
        "High": 'bg-[var(--color-red-600)]',
        "Medium": 'bg-[var(--color-orange-500)]',
        "Low": 'bg-[var(--color-yellow-500)]'
    };

    const priorityClass = badgeColor[priority];
  return (
    <div className={`w-[80px] text-center px-2 border rounded-2xl ${priorityClass} text-white text-sm`}>
      {priority}
    </div>
  )
}

export default PriorityBadge
