const fs=require('fs');
const sum=(req,res)=>{
  console.log("in sum request",req.url);
const body=[];
  req.on('data',(chunk)=>{
    console.log(chunk);
    body.push(chunk);
  });
  req.on('end',()=>{
     const bodystr=Buffer.concat(body).toString();
     console.log(bodystr);
     const params=new URLSearchParams(bodystr);
     const bodyobj=Object.fromEntries(params);
     console.log(bodyobj);
     
     const result=Number(bodyobj.first)+Number(bodyobj.second);
     console.log(result);
     const fulldata={
      first:bodyobj.first,
      second:bodyobj.second,
      result:result,
     };
     fs.writeFileSync('result.txt',JSON.stringify(fulldata));
     res.setHeader('Content-type','text/html');
     res.write(`<html>
                <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Result Page</title>
</head>
<body>
    <h1>The Sum is:${result}
    </h1>
    
</body>
</html>`);

return res.end();
  });
}
exports.sum=sum;