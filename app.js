if(process.env.NODE_ENV != "production"){
    require('dotenv').config();
}
const express=require('express');
const app=express();
const mongoose=require('mongoose');
const port=8080;
const path=require('path');
const methodOverride=require('method-override');
const ejsMate=require('ejs-mate');
const ExpressError=require('./utils/ExpressError.js');
const session = require('express-session');
const MongoStore = require('connect-mongo').default;;
const flash=require('connect-flash');
const passport = require('passport');
const LocalStrategy = require('passport-local');
const User = require('./models/user.js');
const Listing = require('./models/listing.js');

const listingRouter= require('./routes/listing.js');
const reviewRouter = require('./routes/review.js');
const userRouter = require('./routes/user.js');

const dbUrl = process.env.ATLASDB_URL;

main().then(()=>{
    console.log("MongoDB is connected");
}).catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect(dbUrl);
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"/public")))


const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto:{
        secret:process.env.SECRET,
    },
    touchAfter:24*3600
});

store.on("error",(err)=>{
    console.log("ERROR IN MONGO SESSION STORE",err);
});
const sessionOptions={
    store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires : Date.now() + 7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
        httpOnly:true
    },
};

app.use((req,res,next)=>{
    res.locals.success=[];
    res.locals.error=[];
    res.locals.currUser=null;
    next();
});

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser=req.user || null;
    next();
});

app.get("/",async(req,res)=>{
    let featuredListings = [];
    try{
        featuredListings = await Listing.find({}).limit(3);
    }catch(err){
        featuredListings = [];
    }
    res.render("home.ejs",{featuredListings});
});

// app.get("/demouser",async(req,res)=>{
//     let fakeuser = new User({
//         email:"student@gmail.com",
//         username:"college-student"
//     });
//     let registeredUser = await User.register(fakeuser,"helloworld");
//     res.send(registeredUser);

// });

app.use("/listings",listingRouter);
app.use("/listings/:id/reviews",reviewRouter)
app.use("/users",userRouter);

app.all("/{*splat}",(req,res,next)=>{
    next(new ExpressError(404,"Page Not Found"));
});
app.use((err,req,res,next)=>{
    let {status=500,message="Something went wrong"}=err;
    res.locals.success=res.locals.success || [];
    res.locals.error=res.locals.error || [];
    res.locals.currUser=res.locals.currUser || req.user || null;
    res.status(status).render("error.ejs",{status,message});
    //res.status(status).send(message);
});
app.listen(port,()=>{
    console.log("Server is listening to port 8080");
});
// app.get("/testlistings",async(req,res)=>{
//     let sampleListings=new Listing({
//         title: "My New Villa",
//         description:"By the beach",
//         price:1200,
//         location:"Calangute,Goa",
//         country:"India"
//     });
//     await sampleListings.save()
//     console.log("sample was saved");
//     res.send("successful testing");
// });
