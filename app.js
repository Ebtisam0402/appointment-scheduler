// import the express module
import express from 'express';


// Create an instance of an Express application
const app = express();

//Enable static file serving
app.use(express.static('public'));

// Alllow the app to parse form data
app.use(express.urlencoded({extended: true}));

// Create an array to store orders
const appointments = [];

//Define the port number where our server will listen
const PORT = 3007;

// Define a default "route"('/')
//req: contains information about the coming request
// res: allows us to send back a response to the client
app.get('/', (req,res) => {
    //send a response to the client
    res.sendFile(`${import.meta.dirname}/views/home.html`);
});


//Define a "confairmation" route
app.get('/confirm', (req,res) => {
    
   res.sendFile(`${import.meta.dirname}/views/confirm.html`);  
})

//Define a "admin" route
app.get('/admin', (req,res) => {
    res.send(appointments);
   // res.sendFile(`${import.meta.dirname}/views/admin.html`);  
})
//Define a "submit-order" route
app.post('/submit', (req,res) => {
    
   //res.sendFile(`${import.meta.dirname}/views/confirmation.html`);  
    //console.log(req.body);
   // Create a Json object to store the data
   const appointment = {
  fname: req.body.fname,
  lname: req.body.lname,
  date: req.body.date,
  time: req.body.time,
};

//Add order to array
appointments.push(appointment);
console.log(appointments);

// Send user to confirmation page
res.sendFile(`${import.meta.dirname}/views/confirm.html`);  
})

//Start the server and make it listen on the port
// specified
app.listen(PORT,() => {
    console.log(`Server is running at http://localhost:${PORT}`);
});