const express = require('express');

const app = express();

const { adminAuth, userAuth } = require("./middlewares/auth");

app.use("/admin",adminAuth);

app.use("/", (err, req,res,next)=>{
    if(err){
        res.status(500).send("Something went wrong");
    }
});

app.get("/getUserData",(req,res)=>{
    // try {

    // }catch(Error){

    // }
    // Logic of DB call and get user data 
    throw new Error("Nikhil Error");
    res.send("All Data sent");
});

app.use("/", (err, req,res,next)=>{
    if(err){
        res.status(500).send("Something went wrong");
    }
});

app.listen(3000, () => {
    console.log("server is successfully listening on port 3000");
});