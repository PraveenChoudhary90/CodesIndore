const express  =require('express');
const app = express();
const cors  =require('cors');
const bodyParser = require("body-parser");
const mongoose  =require("mongoose");
const UserRoute = require("./Routes/UserRoute");
require("dotenv").config();

app.use(cors());
// Parse incoming requests with JSON payloads
app.use(bodyParser.json());

// Parse incoming requests with urlencoded payloads
app.use(bodyParser.urlencoded({ extended: true }));

mongoose.connect("mongodb+srv://pc852180_db_user:J4scnLhN1lozoPx0@cluster0.z8jp6ha.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0").then(()=>{
    console.log("DB IS CONNECTED");
})



// J4scnLhN1lozoPx0

app.use("/user", UserRoute);

app.listen(8000, ()=>{
    console.log("Server is running on 8000 port");
})