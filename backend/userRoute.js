const express = require('express')
const router = express.Router()
const User = require('./user')
const nodemailer = require('nodemailer')  

async function sendNotification(messageData) {
    let transporter = nodemailer.createTransport({
        service:'gmail',
        auth: {
            user: 'tushargupta10th@gmail.com',
            pass:'ybix vwzl hbxa xeqy'  
        }
    })

    await transporter.sendMail({
        from: messageData.email,
        to: 'tushargupta10th@gmail.com',
        subject: `New message from ${messageData.name}`,
        text: `Name: ${messageData.name} 
Email: ${messageData.email}
Message: ${messageData.message}` 
    })  

    console.log('Notification email sent')
}

router.post('/data', async (req,res)=>{
    try{
        const data = req.body
        const newUser =  new User(data)
        const response = await newUser.save() 
        await sendNotification(data)
        res.status(200).json(response)
    }catch(err){
        console.log(err)
        res.status(500).json({message:'Internal server error'})
    }
})

module.exports = router
