const express=require('express');
const hostrouter=express.Router();


hostrouter.get("/add-home",(req,res,next)=>{
 res.send(`<h1>Register form</h1>
    <form action="/add-home" method="POST">
        <input type="text" name="username" placeholder="Enter your house name" />
        <input type="Submit" />
        </form>
    
    `)
})
hostrouter.post("/add-home",(req,res,next)=>{

    console.log(req.body);
 res.send(`<h1>Registered Sucessfully</h1>
    <a href="/"> Go to Home</a>
    `)
})


module.exports=hostrouter;