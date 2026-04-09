const express = require("express");
const cors  = require("cors");
require("dotenv").config();

const connectDB =  require("./config/dbconnect")

const app = express();

app.use(cors())

app.use(express.json());

app.get("/",(req,res)=>{
    res.send("server running")
})


const startServer = async ()=>{ 
        await connectDB();

        const PORT = process.env.PORT || 3000

        app.listen(PORT , ()=>{
            console.log(`Server started on ${PORT}`);
    });
};

startServer();

