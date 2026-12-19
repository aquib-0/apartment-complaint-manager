import NumberCard from "../../components/NumberCard"
import PieLabelColorsExample from "../../components/PieLabelColorsExample"

const AdminDashboard = () => {
  return (
    <div className="flex flex-1 flex-col justify-start items-center gap-y-2 bg-(--bg) px-4 py-8 overflow-y-scroll">
      <div className="w-full flex justify-start items-center bg-white p-2 rounded-2xl">
        <h2>Work Summary</h2>
      </div>
      <div className="w-full flex flex-wrap p-3 bg-white rounded-2xl items-center justify-center gap-x-2 gap-y-2">
        <NumberCard header={'Total'} number={43} />
        <NumberCard header={'Pending'} number={7} />
        <NumberCard header={'In Progress'} number={0} />
        <NumberCard header={'Resolved'} number={36} />
        <NumberCard header={'Overdue'} number={5} />
      </div>
      <div>
        <PieLabelColorsExample />
      </div>
    </div>
  )
}

export default AdminDashboard
