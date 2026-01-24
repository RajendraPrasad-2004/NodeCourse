const {sum}=require('./sum');
const fs=require('fs');
const reqhandler=(req,res)=>{
           console.log(req.url,req.method);
           if(req.url=='/'){
               res.setHeader('Content-type','text/html');
               res.write(`<html>
                <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Caluclator</title>
</head>
<body>
    <h1> Welcome to Home:</h1>
    <a href="/caluclator">Caluclator</a>
</body>
</html>`);
return res.end();
}
else if(req.url=='/caluclator'){
    res.write(`<html>
        <head>
        <title>Caluclator Page</title>
        </head>
        <body>
        <form action="/caluclate-result" method="POST">
        <input type="text" placehoder="First num" name="first"/>
        <input type="text" placehoder="First num" name="second"/>
        <input type="submit" value="sum"/>
        </form>
        </body>
        </html>`);
        return res.end();

}
else if(req.url=='/caluclate-result' && req.method=='POST'){
     return sum(req,res);
}

res.write(`<html>
                <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Caluclator</title>
</head>
<body>
    <h1> 404 Page not found</h1>
    <a href="/">Go to Home</a>
</body>
</html>`);
return res.end();
}
exports.reqhandler=reqhandler;