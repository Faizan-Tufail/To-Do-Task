import { useState, useEffect } from "react"

const TaskForm = ({ onTaskAdded}) => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState(false)

  const submitDetails = async(e) =>{
    e.preventDefault()
    try {
      const task = { title, description, completed: status }

        // Add API call
        const response = await fetch('/api/todolist/post', {
          method : 'POST',
          body : JSON.stringify(task),
          headers : { 'Content-Type' : 'application/json' },
        })
        const json = await response.json()
        if (response.ok) {
          onTaskAdded(json)
          setTitle('')
          setDescription('')
          setStatus(false)
        }

        console.log("Sending Task:", task)
      
      // reset form

    } catch(error) {
      console.log(error.message)
    }
  }

  return (
    <div className='add-details'>
      <form onSubmit={submitDetails}>
        <label>Title:</label>
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />

        <label>Description:</label>
        <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} />

        <label>Status:</label>
        <select
          className="select-status"
          required
          value={status ? "true" : "false"}
          onChange={(e) => setStatus(e.target.value === "true")}>
          <option value="true">Completed</option>
          <option value="false">Incomplete</option>
        </select>

        <button type="submit">Add Task</button>
      </form>
    </div>
  )
}

export default TaskForm
