import { ChevronLeftIcon } from "lucide-react"
import { useNavigate, useSearchParams } from "react-router-dom"
import "../App.css"

function TaskPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const title = searchParams.get("title")
  const desc = searchParams.get("description")

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center pt-4">
      <div className='w-11/12 sm:w-[600px] space-y-4'>

        <div className="relative">
          <button
            onClick={() => navigate(-1)}
            className="absolute left-0 bg-slate-300 text-neutral-600 p-2 flex items-center justify-center rounded-md hover:bg-slate-400 hover:text-neutral-200 transition-all">
            <ChevronLeftIcon />
          </button>
          <h1 className="flex justify-center items-center text-center h-10 text-3xl text-slate-100 font-bold">
            Detalhes da Tarefa
          </h1>
        </div>

        <div className="space-y-4 p-6 bg-slate-300 rounded-md shadow-lg w-full">
          <h2 className="text-center text-xl text-slate-600 font-bold capitalize">{title}</h2>
          <p className="text-wrap text-slate-600 capitalize">{desc}</p>
        </div>

      </div>
    </div>
  )
}

export default TaskPage