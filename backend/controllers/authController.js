import User from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';



// register new user

export const register = async (req, res)=>{
    const {username,email, password} = req.body;
    try {
        const hashed = await bcrypt.hash(password, 10);
        const user = await User.create({username, email, password:hashed});
        res.status(201).json({ message:"Registered successfully" });
        
    } catch (error) {
        res.status(400).json({ message:error.message} );
        
    }
};

// validate the login credentials and provide JWT

export const login = async (req, res)=>{
    const {email, password} = req.body;
    try {
        const user = await User.findOne({email});
        if(!user) return res.status(400).json({message: "User not found"});

        const match = await bcrypt.compare(password, user.password);

        if(!match) return res.status(400).json({message: "Wrong password!"});

        const token = jwt.sign({id:user.id}, process.env.JWT_SECRET, { expiresIn:'1d' });
        res.json({token, username:user.username});

    } catch (error) {
        res.status(500).json({ message:error.message });
    }
}
