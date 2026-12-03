const express = require('express')

require('dotenv').config()
 require('./database/database')

const PORT = process.env.PORT || 2222

const app = express()


app.use(express.json())

app.listen (PORT,()=>{
console.log(`server is running on port: ${PORT}`)
})