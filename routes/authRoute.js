/* routes/authRoutes.js*/

const express = require('express');
const router = express.Router();

const { getAllUsers, registerUser, authUser, getMe } = require('../controllers/authController');
const { authorizeUser } = require('../middleware/authMiddleware');

//routers
router.get('/', getAllUsers);
router.post('/register', registerUser);
router.post('/login', authUser);
router.get('/me',authorizeUser, getMe);

module.exports = router;
