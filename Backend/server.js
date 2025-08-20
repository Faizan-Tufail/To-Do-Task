const express = require ('express')
const mongoose = require ('mongoose')
const route = require('./Routes/ToDoRoute.js')
const app = express()

app.use(express.json())
app.use('/api',route)

//Importing dotenv file.
require('dotenv').config()

mongoose.connect(process.env.ATLAS).then(() =>{
    app.listen(process.env.PORT,()=>{
        console.log(`Listening on the port ${process.env.PORT}`)
    })
}).catch(()=>{
    console.log('Error connecting to MongoDB')
})

