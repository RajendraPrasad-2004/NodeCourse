// core modules
const http = require('http');
//external modules 
const express=require('express');
const requesthandler=require('./second');
const app=express();
app.use((req,res,next)=>{
      console.log("first middleware",req.url,req.method);
      next();
})


app.use((req,res,next)=>{
      console.log("first middleware",req.url,req.method);
      res.send("<p><b>My Self Rajendra prasad Cl</b></p>");
})
const server = http.createServer(app);
const port = 5003;
server.listen(port, () => {
    console.log(`Server running successfully on : http://localhost:${port}`);
});
