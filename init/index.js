const mongoose = require('mongoose');
const initData = require('./data.js');
require("dotenv").config();
const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

const listing = require('../models/listing.js');
console.log("ATLASDB_URL =", process.env.ATLASDB_URL);

const MONGO_URL = process.env.ATLASDB_URL;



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
  .then(async () => {
    console.log("Connected to MongoDB");
    await initDB();
  })
  .catch((err) => {
    console.log(err);
  });

