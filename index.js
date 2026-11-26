import express from "express";
const app=express();

app.get("/",(req,res)=>
{
    req.json({status:"ok","message":"My name is Saurabh Thapliyal"});
})

app.listen(8264,(err)=>
{
    try{
        console.log("Server running in 3001 port");
    }
    catch{
        console.log("show me the error",err)
    }
})