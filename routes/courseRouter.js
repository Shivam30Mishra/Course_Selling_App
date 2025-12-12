const { Router }   = require('express')
const courseRouter = Router()

courseRouter.post('/purchase', (req,res) => {
    res.send('this is the purchased endpoint')
})

courseRouter.get('/preview', (req,res) => {
    res.send('this is preview of the purchased courses')
})

module.exports = {
    courseRouter : courseRouter
}