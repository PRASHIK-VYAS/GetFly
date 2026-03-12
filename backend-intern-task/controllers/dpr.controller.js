const DPR = require("../models/dpr.model");
const Project = require("../models/project.model");

exports.createDPR = async (req,res)=>{
  try{
    const projectId = req.params.id;

    // ensure project exists to avoid FK errors
    const project = await Project.findByPk(projectId);
    if(!project){
      return res.status(404).json({message:"Project not found"});
    }

    // basic validation
    if(!req.body.date){
      return res.status(400).json({message:"date is required (YYYY-MM-DD)"});
    }

    const report = await DPR.create({
      project_id:projectId,
      user_id:req.user.id,
      ...req.body
    });

    res.status(201).json({
      message:"Report created",
      dprId:report.id
    });
  }catch(err){
    console.error("createDPR error", err);
    res.status(500).json({error:err.message});
  }
};

exports.getProjectDPRs = async (req,res)=>{
  try{
    const reports = await DPR.findAll({
      where:{project_id:req.params.id}
    });

    res.json(reports);
  }catch(err){
    res.status(500).json({error:err.message});
  }
};
