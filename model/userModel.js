const mongoose = require('mongoose')

const userSchema =new mongoose.Schema({
    fullName: {
    type: String,
    required: true
    },
    email:{
        type: String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:false
    },
    gender:{
        type:String,
        enum:['male','female'],
        required: false
    },
    dateofBirth: {
        type: String,
        required:false
    },
    status:{
        type: String,
        enum:['active','suspended','deleted'],
        required:true,
    default:'active'
    },
   otp: {
    type: String
   },
}, {
    timestamps:true
})
    
const userModel = mongoose.model('Users',userSchema)

module.exports = userModel