const Listing=require('./models/listing.js');
const Review=require('./models/review.js');
const {listingSchema,reviewSchema} = require("./schema.js");
const ExpressError=require('./utils/ExpressError.js');

module.exports.isLoggedin = (req,res,next) =>{
    if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("error","You must be logged in to create/update a listing");
        return res.redirect("/users/login");
    }
    next();
}
module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
};
module.exports.isOwner=async(req,res,next)=>{
    let {id}=req.params;
        let listing = await Listing.findById(id);
        if(res.locals.currUser && !res.locals.currUser._id.equals(listing.owner._id)){
            req.flash("error","Access Denied.You don't have permission to update/delete this listing");
            return res.redirect(`/listings/${id}`);
        }
    next();
}
module.exports.isAuthor=async(req,res,next)=>{
    let {id,reviewId}=req.params;
        let review = await Review.findById(reviewId);
        if(res.locals.currUser && !res.locals.currUser._id.equals(review.author)){
            req.flash("error","Access Denied.You don't have permission to delete this Review");
            return res.redirect(`/listings/${id}`);
        }
    next();
}
module.exports.validateListing = (req,res,next)=>{
    let {error}=listingSchema.validate(req.body);
    if(error){
        let eMsg = error.details.map((el)=> el.message).join(",");
        return  next(new ExpressError(400,eMsg));
    }else next();
};
module.exports.validateReview = (req,res,next)=>{
    let {error}=reviewSchema.validate(req.body);
    if(error){
        let eMsg = error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400,eMsg);
    }else next();
};