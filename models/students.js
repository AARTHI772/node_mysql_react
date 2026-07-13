const express = require('express');
const router = express.Router();
const db = require('../db');

router.post("/addStudent",(req,res)=>{
    const{student_name,student_age,student_group,register_number,register_date,student_email,password}=req.body;
    db.query(
        "CALL add_student(?,?,?,?,?,?,?)",
        [student_name,student_age,student_group,register_number,register_date,student_email,password],
        (err,result)=>{
            if(err){
                console.log(err);
                return res.status(500).json({
                    message:"student not added"
                });
            }
else{
            res.json({
                message : "student added successfully",
                data : result[0]
            });
        }
    }
    );
});

router.post("/viewStudent",(req,res)=>{
    const { student_id } = req.body;
    db.query(
        "CALL view_students(?)",
        [student_id],

        (err,result) => {
            if(err){
                console.log(err)
                return res.status(500).json({
                    message : "students not found"
                });  
            }
else{
            res.json({
                message : "student displayed successfully",
                data: result[0],
                total_students: result[1][0].total_students
            });
        }
    }
    );
});

router.post("/updateStudent",(req,res)=>{
    const{student_id,student_name,student_age,student_group,register_number,register_date,student_email,password}=req.body;
    db.query(
        "CALL UPDATE_STUDENT(?,?,?,?,?,?,?,?)",
        [student_id,student_name,student_age,student_group,register_number,register_date,student_email,password],
        (err,result)=>{
            if(err){
                console.log(err);
                return res.status(500).json({
                    message:"student not updated"
                });
            }
else{
            res.json({
                message : "student updated successfully",
                data : result[0]
            });
        }
    }
    );
});

router.post("/deleteStudent",(req,res)=>{
    const{student_id} = req.body;
    db.query(
        "CALL delete_student(?)",
        [student_id],

        (err,result)=>{
        if(err){
           console.log(err);
           return res.status(500).json({
            messgae : "student not deleted"
           })
        }
        else{
             res.json({
                message : "student deleted successfully",
                data : result[0]
            });
        }
    }
    )
    
})

router.post("/viewSingleStudent",(req,res)=>{
    const{student_id} = req.body;
    db.query(
        "CALL view_single_student(?)",
        [student_id],
        (err,result)=>{
            if(err){
                console.log(err)
                return res.status(500).json({
                 message : "Not find the single student data"
                })
            }
            else{
                res.json({
                    message:"student finded",
                    data :result [0]

                })
            }
        }
    )
})

router.post("/searchStudent",(req,res)=>{

    const{student_name} = req.body;

    db.query (
        "CALL search_student(?)",
        [student_name],
        (err,result)=>{
            if(err){
                console.log(err)
                return res.status(500).json({
                  message : "searched student is not there"  
                })
            }
            else{
                res.json({
                    message : "searched student is there",
                    data :result [0]
                })
            }
        }
    )

})


router.post("/addCourse",(req,res)=>{

    const{student_id,course_name,course_duration,course_fees,trainer_name,course_start_date}= req.body

    db.query(
        "CALL add_course(?,?,?,?,?,?)",

        [student_id,course_name,course_duration,course_fees,trainer_name,course_start_date],

        (err,result)=>{
            if(err){
                console.log(err)
               return res.status(500).json({
                    message:"course not added"
                })
            }
            else{
                res.json({
                    message: "course added successfully"
                }) 
            }
        }

    )

})

router.post("/viewCourse",(req,res)=>{
    const{course_id}= req.body
        db.query (
            "CALL view_course(?)",
            [course_id],
            (err,result)=>{
                if(err){
                    console.log(err)
                    return res.status(500).json({
                        message : "courses not found"
                    })
                }
                else{
                    res.json({
                        message : "courses displayed successfully",
                        data : result[0]
                    })
                }
            }
        )
    }
)


module.exports = router;