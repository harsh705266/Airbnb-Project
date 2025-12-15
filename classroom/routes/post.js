const express=require("express");
const router=express.Router();

//Postes
//index
router.get("/",(req,res)=>{
    res.send("GET for posts");
})

//show route
router.get("/:id",(req,res)=>{
    res.send("GET for post id");
})
//post route
router.post("/",(req,res)=>{
    res.send("Post for posts id");
})
//delete route
router.delete("/:id",(req,res)=>{
    res.send("delete for posts id");
})



module.exports=router;