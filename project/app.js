const express =require('express');

const userrouter=require('./routes/userrouter');
const hostrouter=require('./routes/hostrouter');

const app=express();


app.use(express.urlencoded());
app.use(userrouter);
app.use(hostrouter);

app.use((req,res,next)=>{
    res.status(404).send("<h1>Page not Found</h1>")
})
const port=3001;
app.listen(port,()=>{
    console.log(`Server running on port http://localhost:${port}`);
})