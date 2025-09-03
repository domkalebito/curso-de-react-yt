import { Check, ChevronRightIcon, TrashIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from "./Button"

function Tasks(props) {
  const navigate = useNavigate()

  function onSeeDetailsClick(task) {
    const query = new URLSearchParams()
    query.set("title", task.title)
    query.set("description", task.description)
    navigate(`/task?${query.toString()}`)
  }


  return (
    <ul className="space-y-4 p-6 bg-slate-300 rounded-md shadow-lg w-full">
      {props.tasks.map((task) => (
        <li key={task.id} className="flex justify-between gap-2">
          <button
            onClick={() => props.onTaskClick(task.id)}
            className={`bg-slate-500 text-neutral-200 p-2 rounded-md text-left w-full flex gap-2 hover:bg-slate-400 hover:text-neutral-600 transition-all ${
              task.isCompleted && "line-through"
            }`}
          >
            {task.isCompleted && <Check />}
            {task.title}
          </button>
          <Button onClick={() => onSeeDetailsClick(task)}>
            <ChevronRightIcon />
          </Button>
          <Button onClick={() => props.onDeleteTaskClick(task.id)}>
            <TrashIcon />
          </Button>
        </li>
      ))}
    </ul>
  )
}

export default Tasks