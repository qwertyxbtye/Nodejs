const mongoose = require('mongoose')

// attributes of user
const userSchema = new mongoose.Schema({
    firstName: { 
        type: String 
    },
    lastName: { 
        type: String 
    },
    age:{ 
        type: Number 
    },
    emailId: { 
        type: String 
    },
    password: { 
        type: String 
    }
})

const USER = mongoose.model('USER', userSchema)

module.exports = USER