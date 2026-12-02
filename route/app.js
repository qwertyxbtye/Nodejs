let express = require('express')    

let app = express()  


// entire route will be matched with the url from top to bottom , if any part of the route matches the url then the req would be served by that route 
// if user types url something like '/namaste', '/test', '/app' , since the routes '/' matches with '/' of the url '/test' req would be served by '/' route 
// order of routes matter

app.use('/', (req,res) => {
    res.send('hello from server')
})

app.use('/test', (req,res) => {
    res.send('hello from test')
})

app.use('/app', (req,res) => {
    res.send('hello from app')
})

//server listens on port 3000 
app.listen(3000, () => {
    console.log('server is running on port 3000')
})




// -----------------------------------------------------------------------------------------------------


// all the routes are different and serve different req , even though the name is same
app.get('/user', (req,res) => {
    res.send('hello from user get')
})

app.post('/user', (req,res) => {
    res.send('hello from user post')
})

app.delete('/user', (req,res) => {
    res.send('hello from user delete')
})


//serve all req i.e. get , post , delete
app.use('/user', (req,res) => {
    res.send('hello from app')
})
