const express = require("express");
const router = express.Router();
const Listing = require("../models/listing");


const Booking = require("../models/booking");
const { isLoggedIn } = require("../middleware");

// My Bookings
router.get("/", isLoggedIn, async (req, res) => {

    const bookings = await Booking.find({
        user: req.session.userId
    }).populate("listing");

    res.render("bookings/index", { bookings });
});

// Create Booking
router.post("/:id", isLoggedIn, async (req, res) => {

    const { checkIn, checkOut, guests } = req.body;

    // Check-Out must be after Check-In
    if (new Date(checkOut) <= new Date(checkIn)) {
        req.flash(
            "error",
            "Check-Out date must be after Check-In date!"
        );
        return res.redirect(`/listings/${req.params.id}`);
    }

    const listing = await Listing.findById(req.params.id);

    const booking = new Booking({
        listing: listing._id,
        user: req.session.userId,
        checkIn,
        checkOut,
        guests
    });

    await booking.save();

    req.flash("success", "Booking created successfully!");
    res.redirect(`/listings/${listing._id}`);});

	
	router.delete("/:bookingId", isLoggedIn, async (req, res) => {

    const booking = await Booking.findById(req.params.bookingId);

    const listingId = booking.listing;

    await Booking.findByIdAndDelete(req.params.bookingId);

    req.flash("success", "Booking Cancelled Successfully!");

    res.redirect(`/listings/${listingId}`);
});

module.exports = router;