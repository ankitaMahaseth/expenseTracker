/*
D:\Software\mongodb-win32-x86_64-windows-8.2.1\bin\mongod.exe --dbpath="D:\Study\data\db"
*/
require('dotenv').config();

const express = require('express');
const authRoutes = require('./routes/authRoute');
const expenseRoute = require('./routes/expenseRoute');

const app = express();

//Database connection
const connectDb = require("./config/db");
connectDb();

//to show JSON data 
app.use(express.json()) ;

//HomeRoute
app.get("/",(req,res)=>{
    res.send("Welcome To Expense Tracker API");
})

// API Routes
app.use('/api/auth', authRoutes);
app.use("/api/expense", expenseRoute);

module.exports = app;


