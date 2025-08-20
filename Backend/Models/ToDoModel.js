const mongoose = require ('mongoose')

const todoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        // Trim will remove the extra spaces from start & end.
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
        },
    completed:{
        type:Boolean,
        // required: true,
        default:false
        },

    deadline:{
        type:Date
    },

    createdAt:{
        type: Date,
        default: Date.now
    },
    updatedAt:{
        type:Date,
        default:Date.now
        }
    

}, {timestamps:true})

const To_Do_Task = mongoose.model('Todo', todoSchema)

module.exports = To_Do_Task