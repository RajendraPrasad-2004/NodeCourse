const http = require('http');
const requesthandler=require('./second');
const server = http.createServer(requesthandler);
const port = 5002;
server.listen(port, () => {
    console.log(`Server running successfully on : http://localhost:${port}`);
});
