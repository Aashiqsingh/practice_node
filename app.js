const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');


const app = express();
app.use(express.json());

const adminRoutes = require('./routes/adminRoutes');
app.use("/admin",adminRoutes);

const userRoutes = require('./routes/userRoutes');
app.use("/user",userRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/BijendraData").then(()=>{
    console.log("Connected to database");
    
}).catch((err)=>{
    console.log(err);
})

app.listen(3000,()=>{
    console.log("Server started at port 3000");
})
