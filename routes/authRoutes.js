const expreess = require("express");
const router = expreess.Router();
const { registerUser, loginUser, logoutUser } = require("./../controller/authController");


router.post("/register",(req,res)=>{
    res.send("register route is working");
});
router.post("/login",(req,res)=>{
    res.send("login route is working");
});
router.post("/user",(req,res)=>{
    res.send("user route is working");
});

module.exports = router;