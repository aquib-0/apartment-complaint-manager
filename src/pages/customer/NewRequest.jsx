import ComplaintForm from "../../components/ComplaintForm"

const NewRequest = () => {
  return (
    <div className="w-full h-full flex flex-col flex-1 justify-start items-center bg-(--bg) px-2 py-10 gap-y-1">
      <div className="w-full p-4 bg-white rounded-xl">
        <h2>New Maintainance</h2>
      </div>
      <ComplaintForm />
    </div>
  )
}

export default NewRequest
