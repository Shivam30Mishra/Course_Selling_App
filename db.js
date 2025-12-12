const mongoose = require('mongoose')
const Schema   = mongoose.Schema
const objectId = Schema.objectId

console.log("connected to")

await mongoose.connect('mongodb+srv://theshivammishra10:FplMvxQUrSkAILoi@cluster0.pnzat9b.mongodb.net/')

const UserSchema = new Schema({
    email     : { type : String, type : unique},
    password  : String,
    firstName : String,
    lastName  : String
})

const adminSchema = new Schema({
    email     : { type : String, type : unique },
    password  : String,
    firstName : String,
    lastName  : String
})

const courseSchema = new Schema ({
    title       : String,
    description : String,
    price       : Number,
    imageURL    : String,
    creatorId   : ObjectId
})

const purchaseSchema = new Schema({
    courseId : objectId,
    userId   : objectId
})

const userModel     = mongoose.model("users",UserSchema)
const adminModel    = mongoose.model("admin",adminSchema)
const courseModel   = mongoose.model("course",courseSchema)
const purchaseModel = mongoose.model("purchase",purchaseSchema)

module.exports {
  userModel,  
  adminModel,
  courseModel,
  purchaseModel
}