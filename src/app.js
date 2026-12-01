const express = require('express');

const app = express();


app.get("/user",(req,res) => {
    res.send({ firstName: "Nikhil", lastNmae: "Chougule"});
});

app.post("/user",(req,res)=>{
    console.log("Data successfully saved to database!");
    res.send("Data successfully saved to database!");
});

app.patch("/user",(req,res)=>{
    console.log("Data successfully Updated");
    res.send("Data successfully Updated!");
});

app.use("/hello/2",(req,res)=>{
    res.send("Hello 2");
});

app.use("/hello/xyz",(req,res)=>{
    res.send("Hello xyz");
});

app.use("/hello",(req,res)=>{
    res.send("Hello hello hello");
});

app.use("/test",function(req, res) {
    res.send("hello from the server.");
}); 

app.use("/",(req,res)=>{
    res.send("Namaste Nikhil");
});

app.listen(3000, () => {
    console.log("server is successfully listening on port 3000");
});