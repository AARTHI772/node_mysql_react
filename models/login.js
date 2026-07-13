const express = require('express');

const router = express.Router();

const db = require("../db");

router.post("/loginStudent", (req, res) => {

    const { student_email, password } = req.body;

    db.query(
        "CALL login_student(?,?)",

        [student_email, password],

        (err, result) => {

            if (err) {

                console.log(err);

                 return res.status(500).json({
                    message: "Login failed"
                });

            }

           
             if (result[0].length > 0) {

                res.status(200).json({
                    message: "Student Login Successfully",
                    data: result[0]
                });

            } else {

                res.status(401).json({
                    message: "Invalid email or password"
                });

            }

        }

    );

});

module.exports = router;