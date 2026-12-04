



const adminAuth = (req,res,next)=>{
    console.log("admin auth is getting checked!!");
    const token = "xyz";
    const isAdminAuthorized = token === "xyz";

    if(!isAdminAuthorized){
        res.status(401).send("Unauthorized acess");
    }else{
        next();
    }
}

const userAuth = (req,res,next)=>{
    console.log("User auth is getting checked!!");
    const token = "xyz";
    const isAdminAuthorized = token === "xyza";

    if(!isAdminAuthorized){
        res.status(401).send("Unauthorized acess");
    }else{
        next();
    }
}

module.exports= { adminAuth, userAuth };