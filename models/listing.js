const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const Review = require('./review');
const { ref } = require('joi');
const user = require('./user');

const listingSchema = new Schema({
  title: { type: String, required: true },
  description: String,
  image: {
    filename: String,
    url: {
      type: String,
      set: (v) =>
        v === ""
          ? "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200"
          : v,
    },
  },
  price: { type: Number, required: true, default: 0 },
  location: String,
  country: String,
    category: {
    type: String,
    enum: [
      "Trending",
      "Rooms",
      "Mountains",
      "Beach",
      "Camping",
      "Lake",
      "City",
      "Luxury",
      "Villas",
      "Pools"
    ],
    default: "Trending"
  },
  reviews: [
    { type: Schema.Types.ObjectId,
      ref: 'Review' }
    ],
    owner:{
      type : Schema.Types.ObjectId,
      ref : "User",
    },
});

listingSchema.post('findOneAndDelete', async (listing) => {
  if (listing) {
    await Review.deleteMany({_id: { $in: listing.reviews }  
    });
  }
});  

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;