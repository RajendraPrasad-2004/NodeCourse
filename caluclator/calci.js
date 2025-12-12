const http=require('http');
const {reqhandler}=require('./handler');
const server=http.createServer(reqhandler);
const port=5005;
server.listen(port,()=>{
    console.log(`server runnning on port http://localhost:${port}`);
});