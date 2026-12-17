const express=require('express');
const router=express.Router();
const wrapAsync=require('../utils/wrapAsync.js');
const Listing=require('../models/listing.js');
const {isLoggedin,isOwner,validateListing} = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });


router.route("/new")
    .get(isLoggedin,listingController.renderNewForm)
    .post(isLoggedin,upload.single('listing[image]'),validateListing,wrapAsync(listingController.createListings));
router.route("/:id")
    .get(isLoggedin,wrapAsync(listingController.showListings))
    .put(validateListing,upload.single('listing[image]'),isLoggedin,isOwner,wrapAsync(listingController.updateListings));

router.get("/",wrapAsync(listingController.index));


router.get("/:id/edit",isLoggedin,isOwner,wrapAsync(listingController.editListings));

router.delete("/:id/delete",isLoggedin,isOwner,wrapAsync(listingController.deleteListings));
module.exports=router;