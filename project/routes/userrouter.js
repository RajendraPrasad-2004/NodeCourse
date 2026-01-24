const express=require('express');
const userrouter=express.Router();


userrouter.get("/",(req,res,next)=>{
 res.send(`<h1> Welcome to AirBnb</h1>
    <a href="/add-home">Home</a>`)
})

module.exports=userrouter;