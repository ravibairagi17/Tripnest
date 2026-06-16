const express = require("express");
const router = express.Router();
const Listing = require("../models/listing");


const Booking = require("../models/booking");
const { isLoggedIn } = require("../middleware");

// My Bookings
router.get("/", isLoggedIn, async (req, res) => {
    try {
        const bookings = await Booking.find({
            user: req.session.userId
        }).populate("listing");

        res.render("bookings/index", { bookings });
    } catch (error) {
        console.error('Error fetching bookings:', error);
        req.flash("error", "Failed to load bookings. Please try again.");
        res.redirect("/listings");
    }
});

// Create Booking
router.post("/:id", isLoggedIn, async (req, res) => {
    try {
        const { checkIn, checkOut, guests } = req.body;

        // Check if req.body exists
        if (!req.body) {
            req.flash("error", "Invalid request data");
            return res.redirect(`/listings/${req.params.id}`);
        }

        // Check-Out must be after Check-In
        if (new Date(checkOut) <= new Date(checkIn)) {
            req.flash(
                "error",
                "Check-Out date must be after Check-In date!"
            );
            return res.redirect(`/listings/${req.params.id}`);
        }

        const listing = await Listing.findById(req.params.id);

        if (!listing) {
            req.flash("error", "Listing not found");
            return res.redirect("/listings");
        }

        const booking = new Booking({
            listing: listing._id,
            user: req.session.userId,
            checkIn,
            checkOut,
            guests
        });

        await booking.save();

        req.flash("success", "Booking created successfully!");
        res.redirect(`/listings/${listing._id}`);
    } catch (error) {
        console.error('Error creating booking:', error);
        req.flash("error", "Failed to create booking. Please try again.");
        res.redirect(`/listings/${req.params.id}`);
    }
});


	router.delete("/:bookingId", isLoggedIn, async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.bookingId);

        if (!booking) {
            req.flash("error", "Booking not found");
            return res.redirect("/bookings");
        }

        const listingId = booking.listing;

        await Booking.findByIdAndDelete(req.params.bookingId);

        req.flash("success", "Booking Cancelled Successfully!");

        res.redirect(`/listings/${listingId}`);
    } catch (error) {
        console.error('Error deleting booking:', error);
        req.flash("error", "Failed to cancel booking. Please try again.");
        res.redirect("/bookings");
    }
});

module.exports = router;