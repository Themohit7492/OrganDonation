const express = require("express");
const app = express();
const path = require("path");
const Donor = require("./views/models/donor");
const session = require('express-session');
const mongoUrl ='mongodb://127.0.0.1:27017/donorDB';
const mongoose = require("mongoose");

mongoose.connect(mongoUrl, {useNewUrlParser: true, useUnifiedTopology: true})
.then(() => {
    console.log("Connected to MongoDB");
})
.catch((err) => {
    console.error("Error connecting to MongoDB:", err);
});

app.use(session({
    secret: 'your-secret-key',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
}));

app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, 'public')))
app.set("view engine","ejs");   

app.get("/",(req,res)=>{
    res.render("home.ejs");
});

app.get("/landing",(req,res)=>{
    res.render("landing.ejs");
});

app.get("/recipient",(req,res)=>{
    res.render("recipient1.ejs");
});

app.get("/recipient2",(req,res)=>{
    res.render("recipient2.ejs");
});

app.get("/recipient3",(req,res)=>{
    res.render("recipient3.ejs");
});

app.post("/recipient3",(req,res)=>{
    res.send("registration successful!");
});

app.get("/donor1",(req,res)=>{
    res.render("donor1.ejs");
});

app.get("/donor2",(req,res)=>{
    req.session.donorData = req.query;
    res.render("donor2.ejs", {x: req.query});
});

app.get("/donor3",(req,res)=>{
    const combinedData = {
        ...req.session.donorData, 
        ...req.query 
    };
    req.session.donorData = combinedData;
    res.render("donor3.ejs", {y: combinedData});
});

app.post("/donor3post",async (req,res)=>{
    console.log("request aaa rhi h");
    try {
        const finalDonorData = {
            ...req.session.donorData,
            ...req.body
        };
        
        const donor = new Donor(finalDonorData);
        await donor.save();
        
    } catch (error) {
        console.error("Error saving donor:", error);
        res.send("Registration failed!");
    }
    res.redirect("/listing");
});

app.get("/listing",async (req,res)=>{   
    const alldata = await Donor.find({});
    res.render("listings.ejs", {alldata});
});

app.listen(8888,()=>{
    console.log("Server is running on port 8888");
});