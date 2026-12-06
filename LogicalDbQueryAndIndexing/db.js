const mongoose = require('mongoose')

async function connectDB() {
    try {
        await mongoose.connect('mongodb+srv://user1:2NdxZPs2ao4NCU8w@cluster1.jfipxck.mongodb.net/dummy-db')
        return 'Database connected'  
    } catch (error) {
        console.log('Database Error:' , error);
        throw error
    }
}

module.exports = connectDB
