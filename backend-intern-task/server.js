const express = require("express");
const sequelize = require("./config/database");
const projectRoutes = require("./routes/project.routes");

require("dotenv").config();

const app = express();

app.use(express.json());



// simple health/root endpoint
app.get("/", (req,res)=>{
  res.json({status:"ok"});
});

app.use("/", projectRoutes);

app.use("/auth",require("./routes/auth.routes"));

sequelize.sync().then(()=>{

  app.listen(process.env.PORT,()=>{
    console.log("Server running");
  });

});
