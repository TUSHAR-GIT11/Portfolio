const express = require('express')
const app = express()
const userRoute = require('./userRoute')
const db = require('./db')
const cors = require('cors');
app.use(cors());

app.use(express.json())
app.use('/user', userRoute)


app.listen(3000, ()=>{
    console.log('running on port 3000')
})