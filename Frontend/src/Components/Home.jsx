import { useEffect, useState } from 'react'
import TasksDetails from './TasksDetails'
import TaskForm from './TaskForm'

const Home = () => {
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch('/api/todolist')
        const json = await response.json()

        if (response.ok) {
          setTasks(json)
        } else {
          console.error('Error fetching tasks:', json)
        }
      } catch (error) {
        console.error('Network error:', error)
      }
    }

    fetchTasks()
  }, [])

  const handleDelete = (id) => {
    setTasks(prevTasks => prevTasks.filter(task => task._id !== id))
  }

  const handleTaskAdded = (newTask) => {
    setTasks(prev => [...prev, newTask])
  }

  return (
    <div className='Home'>
      <div className="task-details">
        <table className='details'>
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <TasksDetails
                key={task._id}
                task={task}
                onDelete={handleDelete}
              />
            ))}
          </tbody>
        </table>
      </div>

      <TaskForm
        onTaskAdded={handleTaskAdded}
        // editingTask={editingTask}
      />
    </div>
  )
}

export default Home