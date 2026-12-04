const express = require('express');

const app = express();

const { adminAuth, userAuth } = require("./middlewares/auth");

app.use("/admin",adminAuth);

app.get("/admin/getAllData",(req,res)=>{
   res.send("All Data sent");
});

app.get("/admin/deleteUser", (req,res)=>{
    res.send("Deleted a User");
});


app.get("/users/:userId",userAuth,(req,res) => {
    console.log(req.params);
    console.log(req.query);
    res.send({ firstName: "Nikhil", lastNmae: "Chougule"});
});

app.get("/user",userAuth,[(req,res,next)=>{
    console.log("1 ");
    // res.append("1st response!!!");
    next();
},
(req,res,next)=>{
    console.log("2 ");
    // res.send("2nd response")
    next();
}],
(req,res,next)=>{
    console.log("3 ");
    // res.send("3rd response")
    next();
},
(req,res,next)=>{
    console.log("4 ");
    // next();
    res.send("4th response")
}
);

app.listen(3000, () => {
    console.log("server is successfully listening on port 3000");
});