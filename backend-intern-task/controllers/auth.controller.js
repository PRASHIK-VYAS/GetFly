const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

//register 

exports.register = async (req,res) => {

  try {

    const {name,email,password,role} = req.body;

    if(!name || !email || !password){
      return res.status(400).json({message:"Missing fields"});
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password,10);

    const user = await User.create({
      name,
      email,
      password_hash:hashedPassword,
      role
    });

    res.status(201).json({
      message:"User created",
      userId:user.id
    });

  } catch(err){
    res.status(500).json({error:err.message});
  }
};

//login

exports.login = async (req,res) => {

  try {

    const {email,password} = req.body;

    const user = await User.findOne({where:{email}});

    if(!user){
      return res.status(401).json({message:"Invalid credentials"});
    }

    const valid = await bcrypt.compare(password,user.password_hash);

    if(!valid){
      return res.status(401).json({message:"Wrong password"});
    }

    const token = jwt.sign(
      {id:user.id,role:user.role},
      process.env.JWT_SECRET,
      {expiresIn:"1d"}
    );

    res.json({
      token,
      user
    });

  } catch(err){
    res.status(500).json({error:err.message});
  }
};