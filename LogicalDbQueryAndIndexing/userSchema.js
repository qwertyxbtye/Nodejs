const mongoose = require('mongoose')
const validator = require('validator')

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
        type: String,
        immutable: true,
        unique: true,        // sets db indexing
        validate(value){
            if(!validator.isEmail(value)) {
                throw new Error("not a valid email")
            }
        }    
    },
    password: { 
        type: String 
    }
})

const USER = mongoose.model('USER', userSchema)

module.exports = USER