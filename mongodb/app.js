const express = require("express");
const connectDB = require("./db");
const USER = require("./schema");

const app = express();

app.use(express.json());              // converts json into js object


// 1. create a document
app.post("/user", async (req, res) => {

  try {
    let data = req.body;
    const user = new USER(data);      // user -> instance of USER model
    await user.save();                //  saving instance in user collection
    //   USER.create({dummyUser}).  does the same thing under the hood
    res.status(200).send("user created !");
  } catch (error) {
    res.status(400).send("Something went wrong : " + error.message);
  }
});

// 2. get document(s)

app.get('/user', async (req,res) => {
    
    try {    
        const users = await USER.find({ firstName: 'john'})
        res.status(200).send(users)
    } catch (error) {
        res.status(400).send("Something went wrong")
        
    }
})

// 3. update document

app.patch('/user', async (req,res) => {

    let data = req.body

    try {
        const user = await USER.findOneAndUpdate({ firstName: 'john'}, data)
        if(user === null) res.status(400).send('something went wrong')
        res.send('user updated successfullt !!' , user)
    } catch (error) {
        res.status(400).send(error)
    }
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
