import Student from '../models/Student.js';


// read all students data
export const getAll = async (req,res)=>{
    const students = await Student.find();
    res.json(students);
}

// insert student
export const create = async (req, res)=>{
    const student = await Student.create(req.body);
    res.status(201).json(student);
}

// update student
export const update = async (req, res)=>{
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {new:true});
    res.json(student);
}

// remove student
export const remove = async (req,res)=>{
    await Student.findByIdAndDelete(req.params.id);
    res.json({message:"Deleted"})
}
