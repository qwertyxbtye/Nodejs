const mongoose = require('mongoose')

// connect to db
async function connectDB() {
    try {
        await mongoose.connect('mongodb+srv://user1:2NdxZPs2ao4NCU8w@cluster1.jfipxck.mongodb.net/dummy-db')
        return 'Database connected'  // sends it to then block in its parameter
    } catch (error) {
        console.log('Database Error:' , error);
        throw error //rejects the promise so the catch block executes
    }
}

module.exports = connectDB
