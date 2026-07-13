const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/registerStudent",(req,res)=>{
    const{student_name,student_age,student_email,password}=req.body;

    db.query(
        "CALL register_student(?,?,?,?)",
        [student_name,student_age,student_email,password],

        (err,result)=>{
             if(err){
                console.log(err)
               return res.status(500).json({
                    message:"student not registered"
                })
             }
             else{
                res.json({
                    message:"student registered",
                    data :result[0]
                })
             }
        }

    )
})

module.exports = router;