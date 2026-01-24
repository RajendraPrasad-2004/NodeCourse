const express=require('express');
const bodyParser=require("body-parser");
const app=express();
const port=5001;
app.use("/",(req,res,next)=>{
    console.log("first dummy middleware",req.url,req.method);
    next();
});
app.use("/",(req,res,next)=>{
    console.log("Second dummy middleware",req.url,req.method);
    next();
});
//app.use("/",(req,res,next)=>{
    //console.log("Second dummy middleware",req.url,req.method);
    //res.send("<h1>Third MiddleWare</h1>");
//});
app.get("/",(req,res,next)=>{
    console.log("Handling / for Get",req.url,req.method);
    res.send("<h1> Welcome to express</h1>");

});
app.get("/Contact-us",(req,res,next)=>{
    console.log("Handling / Contact-us for Get",req.url,req.method);
    res.send(`<h1> Contact Us </h1>
        <form action="/Contact-Us" method="POST">
        <input type="text" name="username" placeholder="Enter your name" />
        <input type="email" name="email" placeholder=Enter Your E-mail"/>

        <input type="Submit" />
        </form>
        
        `);
   
});
app.post("/Contact-us",(req,res,next)=>{
    console.log("post first bodyparser checking request handler",req.url,req.method,req.body);
    next();
})

app.use(bodyParser.urlencoded());

app.post("/Contact-us",(req,res,next)=>{
    console.log("post main request handler",req.url,req.method,req.body);
    res.send("<h1> Thanks for Registeriing</h1>");
})


app.listen(port,()=>{
    console.log(`server running on port: http://localhost:${port}`)
});