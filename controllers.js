const Enroll = require('./models');

exports.createUser = async(req,res)=>{
    try{
        const {studentId,courseId,grade} = req.body;
        if(!studentId || !courseId || !grade)
            return res.status(400).json({message:"Invalid Info"});
        const exist = await Enroll.findOne({studentId});
        if(exist)
            return res.status(409).json({message:"Student already enrolled!"});
        const newStudent = new Enroll(req.body);
        await newStudent.save();
        return res.status(200).json({message:"Student enrolled successfully!"});
    }catch(err){
        return res.status(500).json({error:err});
    }
}