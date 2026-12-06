const jwt = require('jsonwebtoken')
const USER = require('./userSchema')

async function AuthUser(req,res,next) {
    
    let { token } = req.cookies

    let payload = await jwt.verify(token, "NAMASTE@#$#$%#")
    if(!payload) throw new Error('user not found')

    let userDetails = await USER.findById(payload._id)
    if(!userDetails) throw new Error('user not found')

    req.user = userDetails

    next()

}

module.exports = AuthUser