const express = require('express');
const router = express.Router();
const User = require('../models/user');
const bcrypt = require('bcryptjs');
const wrapAsync = require('../utils/wrapAsync');

const userController = require("../controllers/users");

// Render Signup Form 
router.get('/register', userController.renderSignUp);
        
// Handle Signup Logic
router.post('/register', wrapAsync (userController.signUp));
 
// Render Login Form
router.get('/login',userController.renderLogin);

// Handle Login Logic
router.post('/login', userController.loginFome);

// Handle Logout Logic
router.get('/logout', userController.logOut);

module.exports = router;