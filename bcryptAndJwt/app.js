const express = require("express");
const connectDB = require("./db");
const USER = require("./schema");
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const AuthUser = require('./Authmiddleware')
const CookieParser = require('cookie-parser')


const app = express();

app.use(express.json());     
app.use(CookieParser()); 

app.post('/signUp', async (req,res) => {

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

app.post('/login', async (req,res) => {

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

app.get('/user', AuthUser, (req,res) => {
    res.json({
        firstName: req.user.firstName,
        lastName: req.user.lastName,
        age: req.user.age,
        emailId: req.user.emailId,
    })
})

connectDB()
  .then((msg) => {
    console.log(msg);
    app.listen(3000, () => {
      console.log("server runnimg on port 3000");
    });
  })
  .catch((err) => {
    console.log("Db error:", err);
  });
