const User=require("../model/User");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");
const sendEmail=require("../utils/sendmail");


const generateToken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"30d"});
};

// USER REGISTER 
const registerUser=async(req,res)=>{
    const { name,email,password,}=req.body;
    try{
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"User already exists"});
        }
        //TODOS:hash the password before saving to the database
        //TODOS: implement jwt token generation for authentication
        //TODOS:otp sending and verification for email verification
        //TODOS:welcome  mail
        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);
        
        const newUser = User.create({name,email,password: hashedPassword });
         if(newUser){
            const otp = Math.floor(100000 + Math.random() * 900000 ).toString();// Generate a random 6-digit OTP
            const message = `Your OTP for email verification is: ${otp}`;

            await sendEmail(email, "Email Verification", message);
            res.status(201).json({
              _id: newUser._id,
              name: newUser.name,
              email: newUser.email,
              role: newUser.role,
               token: generateToken(newUser._id),
            });
         }
         else{
            res.status(400).json({message:"Invalid user data"});
         }
    }
    catch(error){
        console.error("Error registering user:", error);
        res.status(500).json({message:"Error registering user"});
    }
};
