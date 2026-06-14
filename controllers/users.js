const bcrypt = require('bcryptjs');
const User = require('../models/user');


module.exports.renderSignUp = (req, res) => {
    res.render('user/register');
};

module.exports.signUp = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;
        
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const user = new User({
            username: username,
            email: email, 
            password: hashedPassword
        });

        await user.save(); 
        req.session.userId = user._id;

        
        req.flash('success', 'Welcome to TripNest!');
        res.redirect('/listings');
    } catch (e) {
        req.flash('error', e.message);
        res.redirect('/register');
    }
};

module.exports.renderLogin = (req, res) => {
    res.render('user/login'); 
};

module.exports.loginFome = async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await User.findOne({ username });
        if (!user) {
            req.flash('error', 'Invalid username or password');
            return res.redirect('/login');
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            req.flash('error', 'Invalid username or password');
            return res.redirect('/login');
        }

        // Login Success - Session Set
        req.session.userId = user._id;
        req.flash('success', 'Welcome back to TripNest!');
        let redirectUrl = req.session.redirectUrl || "/listings";
        res.redirect(redirectUrl);
        
    } catch (e) {
        req.flash('error', 'Something went wrong during login.');
        res.redirect('/login');
    }
};

module.exports.logOut =(req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.log(err);
        }
         res.redirect('/listings');
    });
};