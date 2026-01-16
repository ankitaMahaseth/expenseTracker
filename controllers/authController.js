// controllers/authController.js
const asyncHandler = require('express-async-handler');
const userModel = require('../models/userModel');
const AppError = require('../utils/appError');
const generateToken = require('../utils/generateToken');

// Register new user
// POST /api/auth/register
exports.registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, passwordConfirm } = req.body;

  //Check email exist or NOT
  const exists = await userModel.findOne({ email: req.body.email });
  if (exists) return res.status(400).json({ message: 'User already exists' });

  const newUser = await userModel.create({ 
      name: req.body.name,
      email: req.body.email,
      password:req.body.password,
      passwordConfirm: req.body.passwordConfirm
    });

     // Basic validation
    if (!name || !email || !password || !passwordConfirm) {
    return next(new AppError('All fields are required', 400));
    }
   res.status(201).json({
      status:'success',
      token: generateToken(newUser._id),
      data:{
        user:newUser
      }
      })
});

// Auth user & get token
// POST /api/auth/login
//LOGIN HERE

exports.authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // 1. Check email & password exist
  if (!email || !password) {
    return next(new AppError('Please provide email and password', 400));
  }

  // 2. Find user + password
  const user = await userModel.findOne({ email }).select('+password');
  
  if (!user || !(await user.matchPassword(password))) {
    return next(new AppError('Invalid email or password', 401));
  }
  // 3. If everything OK, Generate token

  // const token = generateToken(user._id);

  // 4. Send response

    res.status(200).json({
    status: 'success',
    token:generateToken(user._id),
    user: {
      id: user._id,
      name: user.name,
      email: user.email
    }
  });
});

//  Get logged in user
// GET /api/auth/me
exports.getMe = asyncHandler(async (req, res) => {
  const user = await userModel.find();
  // console.log(req.user.name);
  res.json(`You are  ${req.user.name}`);
});

//exporting all user data
exports.getAllUsers = asyncHandler( async (req, res) => {
  const users = await userModel.find();
  res.json(users);
});
