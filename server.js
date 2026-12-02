const express = require('express')

require('dotenv').config
 require('./database/database')

const PORT = process.env.PORT || 2222
const userModel = ('./routes/userRouter')

const app = express()


app.use(express.json())
app.use(userModel)

app.listen (PORT,()=>{
console.log(`server is running on port: ${PORT}`)
})