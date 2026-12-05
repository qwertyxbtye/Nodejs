const express = require("express");
const connectDB = require("./db");
const CookieParser = require('cookie-parser');
const AuthRouter = require("./AuthRouter");    


const app = express();

app.use(express.json());     
app.use(CookieParser()); 

app.use('/auth', AuthRouter)       // forwards any url starting with '/auth' to Authrouter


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