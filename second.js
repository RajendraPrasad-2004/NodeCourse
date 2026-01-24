
const fs=require('fs');
const Module = require('module');

const  requesthandler=(req, res) => {
    console.log(req.url,req.method);

    if (req.url == '/') {
        res.setHeader('Content-type','text/html');
        res.write(`<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Backend</title>
</head>
<body>
    <form action="/submit-details" method="POST">
         <input type="text" name="name" placeholder="Enter Your Name"><br><br>
         <label for="gender" required>Gender:</label>
         <input type="radio" id="male" name="gender" value="male">
         <label for="male" >Male</label>
         <input type="radio" id="female" name="gender" value="female">
         <label for="female" >Female</label><br>
         <button type="submit">Submit</button>
    </form>
   
</body>
</html>`)
return res.end();
    }

    else if (req.url.toLowerCase() == '/submit-details' && req.method=="POST") {
        const body=[];
        req.on('data',(chunk)=>{
          console.log(chunk)
          body.push(chunk);
         });
         req.on('end',()=>{
            const fullbody=Buffer.concat(body).toString();
            console.log(fullbody);
           const params= new URLSearchParams(fullbody);
          // const bodyobject={};
           //for(const [key,val] of params.entries()){
             //    bodyobject[key]=val;
           //}
           const bodyobject=Object.fromEntries(params)
           console.log(bodyobject);
           fs.writeFile('user.txt',JSON.stringify(bodyobject),error =>{
            console.log('data return sucessfully');
            res.statusCode=302;
           res.setHeader('Location','/');
           return res.end();
           });
           
         });
         
         
    }
};

module.exports=requesthandler;
