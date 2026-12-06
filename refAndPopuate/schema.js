const mongoose = require('mongoose');
const { Schema } = mongoose;

// Parent Model
const userSchema = new Schema({
  firstname: String,
  lastname: String,
  email: String,
  phone: Number
});

// Child Model with ref
const postSchema = new Schema({
  title: String,
  content: String,
  author: {
    type: Schema.Types.ObjectId,
    ref: 'User',      // establish connection btwn collections                 
}
});

const User = mongoose.model('User', userSchema);
const Post = mongoose.model('Post', postSchema);