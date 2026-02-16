const express = require('express');
const mongoose = require('mongoose');
//const dotenv = require('dotenv').config();
const enrollUser = require('./routers');
const app = express();
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/studentdb")
    .then(()=>console.log("DB connected!"))
    .catch((err)=>console.error("Faild to connect DB!",err));

app.use('/api',enrollUser);

app.listen(3000,()=>{
    console.log("Server listening at port 3000");
});