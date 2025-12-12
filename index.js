const express  = require('express')
const app      = express()
const jwt      = require('jsonwebtoken')
const mongoose = require('mongoose')

// router 
const { userRouter }   = require('./routes/userRouter')
const { courseRouter } = require('./routes/courseRouter')
const { adminRouter }  = require('./routes/admin')

app.̥use('api/v1/user',  userRouter)
app.use('api/v1/course',courseRouter)
app.use('/api/v1/admin', adminRouter)

async function main(){
    await mongoose.connect('mongodb+srv://theshivammishra10:FplMvxQUrSkAILoi@cluster0.pnzat9b.mongodb.net/')
    
    app.listen(5000)
}

main()