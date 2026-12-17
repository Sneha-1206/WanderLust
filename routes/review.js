const express=require('express');
const router=express.Router({mergeParams:true});
const wrapAsync=require('../utils/wrapAsync.js');
const {validateReview,isAuthor,isLoggedin}=require("../middleware.js");
const reviewController = require('../controllers/reviews.js');

//Reviews
//Post  Review Route

router.post("/",isLoggedin,validateReview,wrapAsync(reviewController.createAndPostReview));

//Delete  Review Route
router.delete(("/:reviewId"),isLoggedin,isAuthor,wrapAsync(reviewController.deleteReview));
module.exports=router;