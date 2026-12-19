
const NumberCard = ({header, number}) => {
  return (
    <div className="min-w-[150px] max-w-[200px] flex flex-1 flex-col gap-y-3 p-4 rounded-lg bg-white shadow-md">
        <p className="text-(--social-bg) font-bold">{header}</p>
        <h3 className="text-xl font-bold text-(--text-h)">{number}</h3>
    </div>
  )
}

export default NumberCard
