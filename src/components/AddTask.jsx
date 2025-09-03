import { useState } from "react"
import Input from "./Input"

function AddTask({onAddTaskSubmit, onNotify}) {
  const [title, setTitle] = useState()
  const [desc, setDesc] = useState()

  function onSubmit() {
    if (!title.trim || !desc.trim) {
      onNotify()
    }else{
      onAddTaskSubmit(title, desc)
      setTitle("")
      setDesc("")
    }
  }

  return (
    <div className="flex flex-col space-y-4 p-6 bg-slate-300 rounded-md shadow-lg w-full">
      <Input
        type="text"
        placeholder="Digite o título da tarefa"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <Input
        type="text"
        placeholder="Digite a descrição da tarefa"
        value={desc}
        onChange={(event) => setDesc(event.target.value)}
      />
      <button type="submit"
        className="text-white font-medium bg-slate-500 py-2 rounded-md hover:bg-slate-400 hover:text-slate-500 transition-all"
        onClick={onSubmit}
      >
        Adicionar
      </button>
    </div>
  )
}

export default AddTask