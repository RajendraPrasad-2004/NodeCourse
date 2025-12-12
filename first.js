
const http=require('http');
const server=http.createServer((req,res)=>{
    console.log(req.url,req.method,req.headers);
    if(req.url==='/'){
        res.setHeader('Content-Type','text/html');;
    res.write('<html>');
    res.write('<head><title>Rajendra</title></head>');
    res.write('<body><h1>Rajendra Prasad</h1></body>');
    res.write('</html>');
      return res.end();
    }
    else if(req.url==='/rajendra'){
        res.setHeader('Content-Type','text/html');;
    res.write('<html>');
    res.write('<head><title>Rajendra</title></head>');
    res.write('<body><h1>Rajendra Prasad CL</h1><img src="/raj.jpg" alt="rajendra"/></body>');
    res.write('</html>');
     return res.end();
    }
    res.setHeader('Content-Type','text/html');;
    res.write('<html>');
    res.write('<head><title>Rajendra</title></head>');
    res.write('<body><h1>Rajendra Prasad</h1></body>');
    res.write('</html>');
    res.end();
    
});
const port=5001;
server.listen(port,()=>{
    console.log(`server runnning on port http://localhost:${port}`);
});
