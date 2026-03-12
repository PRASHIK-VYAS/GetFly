const router = require("express").Router();
const auth = require("../controllers/auth.controller");

// Informative GET endpoints so hitting in browser doesn't 404
router.get("/register",(req,res)=>{
  res.status(405).json({message:"Use POST /auth/register with JSON body {name,email,password,role}"});
});
router.get("/login",(req,res)=>{
  res.status(405).json({message:"Use POST /auth/login with JSON body {email,password}"});
});

router.post("/register",auth.register);
router.post("/login",auth.login);

module.exports = router;
