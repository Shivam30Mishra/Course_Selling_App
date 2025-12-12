const { Router } = require('express')

const userRouter = Router()

userRouter.post('/signup', (req,res)=>{
    res.send('signup endpoint')
})

userRouter.post('/signin', (req,res)=>{
    res.send('signin endpoint')
})

userRouter.get('/purchases', (req,res)=>{
    res.send('purchased courses')
})

module.exports = {
    userRouter : userRouter
}