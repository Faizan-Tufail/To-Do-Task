const express = require("express")
const {getAll,getSingle,addTask,delTask,updateTask} = require ('../Controllers/ToDoController.js')

const router = express.Router()

router.get('/todolist', getAll)

router.get('/todolist/:id', getSingle)

router.post('/todolist/post', addTask)

router.delete('/todolist/:id', delTask)

router.patch('/todolist/:id',updateTask)

module.exports = router