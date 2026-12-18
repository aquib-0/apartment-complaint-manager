
const NumberCard = ({header, number}) => {
  return (
    <div className="min-w-[100px] max-w-[150px] flex flex-1 shrink-0 flex-col gap-y-3 p-4 rounded-lg bg-white shadow-md">
        <p className="text-(--social-bg) font-bold">{header}</p>
        <h3 className="text-xl font-bold text-(--text-h)">{number}</h3>
    </div>
  )
}

export default NumberCard
