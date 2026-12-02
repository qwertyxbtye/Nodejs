let express = require("express");

let app = express();

/* handle multiple route handler , next() */

// 1. routes can have n req handlers app.get('/', fn, fn, fn, fn)
// 2. if no response is send from the req handler the browser frezzes

app.get(
  "/",
  (req, res) => {
    console.log("1");
  },
  (req, res) => {
    console.log("2");
  },
  (req, res) => {
    console.log("3");
  },
);

// 3. sending res from 1st req handler

app.get(
  "/",
  (req, res) => {
    res.send("1");
  },
  (req, res) => {
    console.log("2");
  }
);

// 4. sending res from 2nd req handler
// next() executes the next req handler in sequence, while the code below it waits till the next() fn is executed

app.get(
  "/",
  (req, res) => {
    console.log("1");
    next()
    console.log('finished')
  },
  (req, res) => {
    console.log("2");
    res.send('okay')
  }
);

// output:
// prints 1 
// next() fn execute the 2nd req handler & prints 2
// res send
// next() completed execution
// pointer comes back to console.log('finished') & prints finished

// 5. example 

app.get(
  "/",
  (req, res, next) => {
    console.log("1");
    res.send('Res 1')
    next()
  },
  (req, res) => {
    console.log("2");
    res.send('Res 2')
  }
);

// output:
// 1 prints
// res send
// next() executes 2nd req handler
// 2 prints
// res 2 tries to send res back, but since res is already served we get an error


// 6. example 

app.get(
  "/",
  (req, res, next) => {
    console.log("1");
    next()
    res.send('Res 1')
  },
  (req, res) => {
    console.log("2");
    res.send('Res 2')
  }
);

// output:
// 1 prints
// next() executes 2nd req handler
// 2 prints
// res 2 is send
// pointer comes back to res.send(Res 1) , res 1 tries to send res back, but since res is already served we get an error

// 7. example 

app.get(
  "/",
  (req, res, next) => {
    console.log("1");
    next()
  },
  (req, res, next) => {
    console.log("2");
    next()
  }
);

// output:
// prints 1
// next() execute 2nd req handler
// prints 2
// get error from browser cannot get '/', because the code expects another req handler but it does not exists

app.listen(3000, () => {
  console.log("server is running on port 3000");
});
