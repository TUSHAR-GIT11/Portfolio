const mongoose = require('mongoose')
mongoose.connect('mongodb://127.0.0.1:27017/portfolio');
const db = mongoose.connection;

db.on('connected', ()=>{
    console.log('connected to mongodb server')
})

db.on('disconnected', ()=>{
    console.log('disconnected to mongodb server')
}) 

db.on('error', (err)=>{
    console.log('error',err)
})  

module.exports = db 