const { Router } = require('express')
const adminRouter = Router()
const { adminModel } = require('../db')

adminRouter.post('/signup', (req,res)=>{
    res.send('signup endpoint')
})

adminRouter.post('/signin', (req,res)=>{
    res.send('signin endpoint')
})

adminRouter.post('/course', (req,res) => {
    res.json({
      message : "this is the show all the course endpoint"
    })
})

adminRouter.put('/course', (req,res) => {
    res.send({
      message : "this is route for changing the course"
    })
})
//th remember
adminRouter.get('/course/bulk', (req,res) => {
    res.send({
      message : "this is the endpoint for getting all the courses"
    })
})

module.exports = {
  adminRouter : adminRouter
}
