const express = require('express');

const app = express();


app.use("/",(req,res)=>{
    res.send("Namaste Nikhil");
});

app.use("/hello",(req,res)=>{
    res.send("Hello hello hello");
});

app.use("/test",function(req, res) {
    res.send("hello from the server.");
}); 

app.listen(3000, () => {
    console.log("server is successfully listening on port 3000");
});