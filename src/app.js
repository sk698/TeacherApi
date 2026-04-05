import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser"

const app = express();

app.use(cors({
    origin: true,
    credentials: true
}))

app.use(express.json({limit: "16kb"}));
app.use(express.urlencoded({extended: true, limit: "16kb"}));
app.use(express.static("public"));
app.use(cookieParser());

//test Server
app.get("/", (req,res)=>{
    res.send("Hello World!");
})


//routes import
import teacherRouter from "./routes/teacher.routes.js";


//
app.use("/api/v1/teacher", teacherRouter);


export {app};