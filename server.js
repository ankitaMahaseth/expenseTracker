require('dotenv').config();
const app = require("./app");

//Server Running
const server = app.listen(process.env.PORT,
    ()=>{
        console.log("server is running on:", process.env.PORT)
    }
)

//Server ShutDown
setTimeout(()=>{
    server.close(()=>{
        console.log("server Stopped")
    })
}, 10000000)