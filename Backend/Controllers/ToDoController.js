const To_Do_Task = require('../Models/ToDoModel.js')

// Getting all tasks

const getAll = async(req,res) => {
    try {
        const all = await To_Do_Task.find()
        res.json(all)

    } catch (error) {
        res.json({error: error.message})
    }
}

// Getting single task

const getSingle = async (req,res) =>{
    try {
        const {id} = req.params
        const single = await To_Do_Task.findById(id)
        res.json(single)

    } catch (error) {
        res.status(400) 
        res.json({error: error.message})    }
}

// Adding a new task

const addTask = async(req,res) =>{
    try {
        const {title,description,completed} = req.body

        const add = await To_Do_Task.create({
            title,
            description,
            completed: completed === true || completed === "true"})
        res.json(add)

    } catch (error) {
        res.status(400)
       res.json({error: error.message})
    }
}


// Deleting a Task

const delTask = async(req,res) =>{
    try {
        const {id} = req.params
        const del = await To_Do_Task.findOneAndDelete({_id:id})
        res.json(del)

    } catch (error) {
     res.json({error: error.message})
    }
}

// UPDATE a Task.

const updateTask = async(req,res) =>{

    try {
       const {id} = req.params

       const update = await To_Do_Task.findOneAndUpdate(
        {_id:id},
        {...req.body},
        {new: true, lean:true}
       )

        res.json(update)

    } catch (error) {
        res.json({error: error.message})
    }
}



module.exports = {getAll,getSingle,addTask,delTask,updateTask}