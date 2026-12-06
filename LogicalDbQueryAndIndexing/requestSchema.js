const mongoose = require('mongoose')
const validator = require('validator')

// attributes of user
const requestSchema = new mongoose.Schema({
    fromUserId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    toUserId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    status: {
        type: String,
        enum: {
            values: ['interested','rejected','accepted'],
            message: 'not a valid status'
        }
    }
}, { timestamps: true }
)


//.   REQUEST.findOne({
//         $or: [          
//                 { fromUserId : fromUser._id, toUserId },
//                 { fromUserId : toUserId , toUserId: fromUser._id}
//             ]
requestSchema.index({ fromUserId: 1, toUserId: 1 })     // compound indexing : helps in searching a specific doc faster by assigning indexing to multiple fields


requestSchema.pre('save', function (next) {      // execute before saving the document
    const request = this          // this refers to the current working document/instance eg: {fromUserId,toUserId,status}

    if(request.fromUserId.equals(request.toUserId)) throw new Error('cannot sent reqest to urself')
    next()    
})

const REQUEST = mongoose.model('REQUEST', requestSchema)

module.exports = REQUEST