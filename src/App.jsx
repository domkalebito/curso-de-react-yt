import { useEffect, useState } from 'react'
import { v4 } from 'uuid'
import { ToastContainer, toast } from 'react-toastify'
import AddTask from './components/AddTask'
import Tasks from './components/Tasks'

function App() {
  // const [tasks, setTasks] = useState([
  //   {
  //     id: v4(),
  //     title: "Estudar programação",
  //     description: "Estudar programação para se tornar desenvolvedor full stack.",
  //     isCompleted: false
  //   },
  //   {
  //     id: v4(),
  //     title: "Estudar guitarra",
  //     description: "Estudar guitarra",
  //     isCompleted: false
  //   },
  //   {
  //     id: v4(),
  //     title: "Estudar inglês",
  //     description: "Estudar inglês",
  //     isCompleted: false
  //   },
  //   {
  //     id: v4(),
  //     title: "Estudar espanhol",
  //     description: "Estudar espanhol",
  //     isCompleted: false
  //   }
  // ])
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  )

  function onTaskClick(taskId) {
    const newTasks = tasks.map((task) => {
      if(task.id == taskId) {
        return { ...task, isCompleted: !task.isCompleted }
      } else {
        return task
      }
    })
    setTasks(newTasks)
  }

  function onDeleteTaskClick(taskId) {
    const newTasks = tasks.filter(task => task.id != taskId)
    setTasks(newTasks)
  }

  function onAddTaskSubmit(title, description) {
    const newTasks = {
      id: v4(),
      title: title,
      description: description,
      isCompleted: false
    }
    setTasks([...tasks, newTasks])
  }

  function onNotify () {
    toast.info('Não deixe os campos em branco!', {
      position: "top-center",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: false,
      progress: 0,
      theme: "dark"
    })
  }


  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  // useEffect(() => {
  //   async function fetchTasks(){
  //     const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=10", {
  //       method: "GET"
  //     })
  //     const data = await response.json()
  //     setTasks(data)      
  //   }
  //   fetchTasks()
  // }, [])


  return (
    <div className='w-full h-screen bg-slate-500'>
      <div className='w-screen h-full bg-slate-500 flex flex-col items-center pt-4'>
        <div className='w-11/12 sm:w-[600px] flex flex-col justify-center items-center space-y-4'>
          <h1 className='text-3xl text-slate-100 font-bold text-center'>
            Gereciador de Tarefas
          </h1>
          <AddTask
            tasks={tasks}
            onAddTaskSubmit={onAddTaskSubmit}
            onNotify={onNotify}
          /> 
          <Tasks
            tasks={tasks}
            onTaskClick={onTaskClick}
            onDeleteTaskClick={onDeleteTaskClick}
          />
          <ToastContainer
            position="top-center"
            autoClose={2000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss={false}
            draggable={false}
            pauseOnHover={false}
            theme="dark"
          />
        </div>
      </div>
    </div>
  )
}
// PAREI 02:07:29 - Deploy da aplicação
export default App