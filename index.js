//  const express =  require("express")
//  const {connectMongoDb} = require('./connection')

//  const {reqres, logReqRes} = require('./middleware')
//   const userRouter = require('./router/user')
//   console.log("hii");
//   const app = express();
//    const PORT = 8000;

//    connectMongoDb("mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.7.0")
//    .then(()=>console.log("mongodb connected"))
//    .catch((err)=>console.log("mongo err",err));

// // middleware
// app.use(express.urlencoded({extented:false}));
// app.use(logReqResReqres("log.text"));


// // express will match /api/users path and next path will give to the userRouter
// app.use("/api/users",userRouter);

//    app.listen(PORT,()=>{
//     console.log(`Server started at port ${PORT}`)
//    })

const express = require("express");

const {connectMongoDb} = require('./connection')
const {logReqRes} = require('./middleware')
const userRouter = require('./router/user')

const app = express();
const PORT = 8000;

//Connection
connectMongoDb('mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.7.0')
.then(()=> console.log("MongoDB Connected"))
.catch((err) => console.log("Mongo Error" , err));


//Middlewares
app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(logReqRes("log.txt"));
app.get("/test",(req,res)=>{
    res.send("test working");
})
//Route
//express will match /api/users path and next path will give to the userRouter
app.use("/api/users" , userRouter)



app.listen(PORT , ()=>{
    console.log(`Server started at Port ${PORT}`)
})