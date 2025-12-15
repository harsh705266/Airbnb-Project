const express = require("express");
const app = express();
const users= require("./routes/user.js");
const posts= require("./routes/post.js");
const session=require("express-session");
const { name } = require("ejs");
const flash = require("connect-flash");
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));



const sessionOptions={
        secret: "my supersecretstring",
        resave:false,
        saveUninitialized:true,
};

app.use(session(sessionOptions));
app.use(flash());

app.use((req,res,next)=>{
    res.locals.successMsg=req.flash("success");
    res.locals.errorMsg=req.flash("error");
    next();
})


app.get("/register",(req,res)=>{
    let{name="anonymous"}=req.query;
    req.session.name=name;
    
    if(name==="anonymous"){
    req.flash("error","some error occurred");
    }else{
        req.flash("success","user registered successfully");

    }
    // console.log(req.session);
    res.redirect("/hello");
});

app.get("/hello",(req,res)=>{
    
    res.render("page.ejs", {name: req.session.name});
});



// app.get("/reqcount",(req,res)=>{
//     if(req.session.count){
//         req.session.count++;
//     }else{
//         req.session.count=1;
//     }
   
//     res.send(`you sent a request ${req.session.count} times`);
// });




// app.get("/test",(req,res)=>{
//     res.send("test successfuly");

// });





























app.listen(3000,()=>{
    console.log("server is listening to 3000");
})


//const cookieParser = require("cookie-parser");

// app.use(cookieParser("secretcode"));

// app.get("/getsignedcookie",(req,res)=>{
//     res.cookie("made-in","India",{signed: true});
//     res.send("signed cookie send");
// });

// app.get("/verify",(req,res)=>{
//     console.log(req.cookies);
//     res.send("verified");

// })

// app.get("/getcookies",(req,res)=>{
//     res.cookie("greet","hello");
//      res.cookie("origin","india");
//     res.send("sent you some cookies!");
// });

// app.get("/", (req,res)=>{
//     console.dir(req.cookies);
//     res.send("Hi,I am root!");
// });

// app.use("/users", users);
// app.use("/posts", posts);

