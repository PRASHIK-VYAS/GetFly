const Project = require("../models/project.model");

exports.createProject = async (req,res)=>{

 try{

   const project = await Project.create({
     ...req.body,
     created_by:req.user.id
   });

   res.status(201).json({
     message:"Project created",
     projectId:project.id
   });

 }catch(err){
   res.status(500).json({error:err.message});
 }

};

exports.getAllProjects = async (req,res)=>{

  try{

    const projects = await Project.findAll();

    res.json(projects);

  }catch(err){
    res.status(500).json({error:err.message});
  }

};

exports.getProjectById = async (req,res)=>{

  try{

    const project = await Project.findByPk(req.params.id);

    if(!project){
      return res.status(404).json({message:"Project not found"});
    }

    res.json(project);

  }catch(err){
    res.status(500).json({error:err.message});
  }

};

exports.updateProject = async (req,res)=>{

  try{

    const project = await Project.findByPk(req.params.id);

    if(!project){
      return res.status(404).json({message:"Project not found"});
    }

    await project.update(req.body);

    res.json({message:"Project updated"});

  }catch(err){
    res.status(500).json({error:err.message});
  }

};

exports.deleteProject = async (req,res)=>{

  try{

    const project = await Project.findByPk(req.params.id);

    if(!project){
      return res.status(404).json({message:"Project not found"});
    }

    await project.destroy();

    res.json({message:"Project deleted"});

  }catch(err){
    res.status(500).json({error:err.message});
  }

};
