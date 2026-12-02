let express = require('express')     //getting the express module

let app = express()  //app is the running instance of the express application


// Routes : tells the server how to respond when a user visits a specific url

app.use('/', (req,res) => {
    res.send('hello from server')
})

app.use('/test', (req,res) => {
    res.send('hello from test')
})


//server listens on port 3000 
app.listen(3000, () => {
    console.log('server is running on port 3000')
})