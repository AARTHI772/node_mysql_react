const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/addProduct",(req,res)=>{
    const{product_name,categories,price,update_date}=req.body;
    db.query(
        "CALL add_product(?,?,?,?)",
        [product_name,categories,price,update_date],
        (err,result)=>{
if(err){
    console.log(err);
    res.status(500).json({
        message:"product not added"
    })
    
}
else{
        res.json({
           message : "product added successfully",
           data : result[0]
        })
    }
        }
    ); 
});

router.get("/viewProduct",(req,res)=>{
    const { product_id } = req.query;
    db.query(
        "CALL view_products(?)",
        [product_id],

        (err,result) => {
            if(err){
console.log(err)
res.status(500).json({
    message : "products not found"
})
            }
            else{
                res.json({
                    message : "All Products displayed",
                    data : result [0]
                })
            }
        }
    )
})

router.post("/updateProduct", (req, res) => {

    const {product_id,product_name,categories,price,update_date } = req.body;

    db.query(
        "CALL update_product(?,?,?,?,?)",
        [product_id,product_name,categories,price,update_date],

        (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: "product not updated"
                });
            }

            res.json({
                message: "product updated successfully",
                data: result[0]
            });

        }
    );

});

router.post("/deleteProduct",(req,res)=>{
    const{product_id} = req.body;
    db.query(
        "CALL delete_product(?)",
        [product_id],
        (err,result) =>{
            if(err){
                res.status(500).json({
                    message:"product not deleted"
                })
            }
            else{
                res.json({
                    message : "product deleted successfully",
                    data : result [0]
                })
            }
        }
    )
    
})



module.exports = router;