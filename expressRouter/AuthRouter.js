const express = require("express");
const AuthRouter = express.Router()
const USER = require("./schema");
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

AuthRouter.post('/signUp', async (req,res) => {      //handles url with '/auth/signUp'

    try {
        let { firstName, lastName, age, emailId, password } = req.body
        let hashedPass = await bcrypt.hash(password, 10)
        const user = new USER({
            firstName,
            lastName,
            age,
            emailId,
            password: hashedPass
        })

        await user.save()

        const { _id } = await USER.find({ emailId })
        let token = await jwt.sign({ _id }, "NAMASTE@#$#$%#")   // document _id, signature
        res.cookie('token', token)
        res.send('user registered!');

    } catch (error) {
        res.status(400).send('something went wrong: ' + error.message);
        
    }
})


AuthRouter.post('/login', async (req,res) => {       //handles url with '/auth/login'

    try {
        let { emailId, rawPassword } = req.body

        console.log(emailId, rawPassword);
        
        let { _id, password } = await USER.findOne({ emailId })
        if(!password || !_id) throw new Error("user not found")
        
        let isValisPass = await bcrypt.compare(rawPassword,password)
        if(!isValisPass) throw new Error("user not found")
        
        let token = await jwt.sign({ _id }, "NAMASTE@#$#$%#")   // document _id, signature
        res.cookie('token', token)
        res.send('user loggedin!');

    } catch (error) {
        res.status(400).send('something went wrong: ' + error.message);
        
    }
})

module.exports = AuthRouter