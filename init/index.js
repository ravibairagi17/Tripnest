const mongoose = require('mongoose');
const initData = require('./data.js');

const listing = require('../models/listing.js');

const MONGO_URL = 'mongodb://127.0.0.1:27017/tripnestDB';



async function main() {
	await mongoose.connect(MONGO_URL);
} 

const initDB = async () => {
	await listing.deleteMany({});
	initData.data = initData.data.map((obj) => ({...obj,
		 owner: '6a2ac70cfddc86fa29c0a595'}))
	await listing.insertMany(initData.data);
	console.log("data was initialized");
};

main()
.then(() => {
	console.log('Connected to MongoDB');

})
.catch((err) => {
	console.log(err); 
});

initDB();