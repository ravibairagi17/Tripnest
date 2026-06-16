require("dotenv").config();

const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require('path');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const ExpressError = require('./utils/expressError');
const session = require('express-session');

const review = require('./models/review');
const flash = require('connect-flash');
const LocalStrategy = require('passport-local');
const User = require('./models/user');
const bcrypt = require('bcryptjs');
const userRouter = require("./routes/user"); 
const listingRouter = require("./routes/listing"); 
const reviewRouter = require("./routes/review"); 
const bookingRouter = require("./routes/booking");
const chatbotRouter = require("./routes/chatbot");

const dbUrl = process.env.ATLASDB_URL;
main()
.then(() => {console.log('Connected to MongoDB');

})
.catch((err) => {
	console.error('MongoDB connection error:', err.message);
	console.log('Server running without database connection. Some features may not work.');
});

async function main() {
	await mongoose.connect(dbUrl);
} 

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static('public'));


const sessioOptions = {
	secret:process.env.SECRET ,
	resave: false,
	saveUninitialized: true,
	cookie: {
		expires: Date.now() + 7 * 24 * 60 * 60 * 1000, // 1 week
		maxAge: 7 * 24 * 60 * 60 * 1000,
		httpOnly: true,	
	},
};



app.use(session(sessioOptions)); 
app.use(flash());


app.use((req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    res.locals.currUser = req.session.userId || null; 
    
    next();
});


app.get('/', (req,res) => {
	res.redirect("/listings")
});

app.use("/listings",listingRouter);
app.use("/listings/:id/reviews",reviewRouter);
app.use("/", userRouter);
app.use("/bookings", bookingRouter);
app.use("/api/chatbot", chatbotRouter);

// catch-all route
app.use((req, res, next) => {
  next(new ExpressError(404, 'Page Not Found'));
});

app.use((err, req, res, next) => {
	let { statusCode=500, message='Something went wrong!' } = err;
	res.status(statusCode).render('error.ejs', { message });
	// res.status(statusCode).send(message);	
	
});


 
app.listen(8080, () => {
	console.log('Server is running on port 8080');
});

