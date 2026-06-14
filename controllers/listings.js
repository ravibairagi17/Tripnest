const Listing = require('../models/listing');
const Booking = require("../models/booking");

module.exports.index = async (req, res) => {
	const allListings = await Listing.find({});
   res.render("listings/index", { allListings });
  
	};

module.exports.renderNewFome = (req, res) => {
	res.render("listings/new");
};


module.exports.filterRoute = async (req, res) => {

    const { category } = req.params;

    const allListings = await Listing.find({
        category: category
    });

    res.render("listings/index", { allListings });
};

module.exports.searchBox = async (req, res) => {
	const q = req.query.q;

	const allListings = await Listing.find({
		$or: [
			{ location: { $regex: q, $options: "i" } },
			{ title: { $regex: q, $options: "i" } },
			{ country: { $regex: q, $options: "i" } }
		]
	});

	res.render("listings/index", { allListings });
};


module.exports.showListing = async (req, res) => {
    const { id } = req.params;

    const listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author",
            }
        })
        .populate("owner");

    if (!listing) {
        req.flash("error", "Cannot find that listing!");
        return res.redirect("/listings");
    }

    let bookings = [];

    if (req.session.userId) {
        bookings = await Booking.find({
            listing: id,
            user: req.session.userId
        }).sort({ createdAt: -1 });
    }

    res.render("listings/show", {
        listing,
        bookings
    });
};

module.exports.createListing = async (req, res) => {
   
	const newListing = new Listing({
  ...req.body.listing,
  image: {
    filename: "listingimage",
    url: req.body.listing.image
  }
});
    newListing.owner = req.session.userId;
	await newListing.save();
	req.flash('success', 'Successfully made a new listing!');
	res.redirect('/listings');
};


module.exports.renderEditFome = async (req, res) => {
		const { id } = req.params;
	const listing = await Listing.findById(id);
	if (!listing) {
	req.flash('error', 'Cannot find that listing!');
	return res.redirect('/listings');
	} 
	res.render("listings/edit", { listing });
};


module.exports.updateListing = async (req, res) => {
    const { id } = req.params;
	let listing = await Listing.findById(id);
	
    const listingData = {
      ...req.body.listing,
      image: {
        filename: "listingimage",
        url: req.body.listing.image
      }
    };

    await Listing.findByIdAndUpdate(id, listingData);

    req.flash("success", "Successfully updated the listing!");
    res.redirect(`/listings/${id}`);
};

module.exports.distroyListing = async (req, res) => {
	const { id } = req.params;
	await Listing.findByIdAndDelete(id);
	req.flash('success', 'Successfully deleted the listing!');
	res.redirect('/listings');
};