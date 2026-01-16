const mongoose = require("mongoose");

//Models are here
const userModel = require('../models/userModel');
const expenseModel = require('../models/expenseModel');

async function seedDefaultUsers() {
  
const count1 = await userModel.countDocuments();
  if (count1 === 0) {
    await userModel.insertMany([
      { name: "hello",
        email: "hello@example.com",
        password: "hello123",
        createdAt:"11-30-2025" 
      }
    ]);
    console.log("🌱 Default users inserted");
  }
  else {
    // await userModel.deleteMany({});
    // console.log("all users deleted")
    // console.log("⚙️ Users already exist in database, skipping seed...");
  }
}

async function seedDefaultUsers2() {
const count2 = await expenseModel.countDocuments();
  if (count2 === 0) {
    await expenseModel.insertMany([
      { userId: "1",
        amount : 2000,
        category: "house",
        date:"11-25-2025",
        description:"sdfghjksdfgtyhujksdfghjk",
        createdAt:"11-26-2025"  
      }
    ]);
    console.log("🌱 Default Expenses inserted");
  }
  else {
    // await expenseModel.deleteMany({});
    // console.log("all expenses deleted")
    // console.log("⚙️ Expenses already exist in database, skipping seed...");
  }
}

const connectDb = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        .then(async()=>{
            console.log("Database connected")
            await seedDefaultUsers();
            await seedDefaultUsers2();
        })
    }catch(error){
        console.error("MongoDB connection error:",error)
    }
}
module.exports = connectDb