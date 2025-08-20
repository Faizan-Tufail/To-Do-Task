import { useState } from "react"

const TasksDetails = ({ task, onDelete }) => {
  const [taskDetails, setTaskDetails] = useState(null)

  const delButton = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch(`/api/todolist/${task._id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await response.json()
      if (response.ok) {
        setTaskDetails(json)
        // also update parent list by calling callback
        onDelete(task._id)
      } else {
        console.log(json.error || "Failed to delete")
      }
    } catch (error) {
      console.log(error.message)
    }
  }

  return (
    <tr>
      <td className="title">{task.title}</td>
      <td className="description">{task.description}</td>
      <td className="status">{task.completed ? "Completed" : "Incomplete"}</td>
      {/* <td>{task.deadline}</td> */}
      <td>

        <button className="delete" onClick={delButton}>
          <span className="material-symbols-outlined">delete</span>
        </button>
      </td>
    </tr>
  )
}

export default TasksDetails