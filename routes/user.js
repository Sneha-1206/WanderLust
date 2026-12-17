const express=require('express');
const router=express.Router();

const wrapAsync = require("../utils/wrapAsync");
const passport = require('passport');
const { saveRedirectUrl } = require('../middleware');
const userController = require('../controllers/users');

router.route("/signup")
    .get(userController.renderSignupPage)
    .post(wrapAsync(userController.signup));

router.route("/login")
    .get(userController.RenderloginPage)
    .post(
    saveRedirectUrl,
    passport.authenticate("local",{
        failureRedirect:'/users/login',
        failureFlash:true}),
    wrapAsync(userController.login));

router.get("/logout",userController.logout);
module.exports=router;