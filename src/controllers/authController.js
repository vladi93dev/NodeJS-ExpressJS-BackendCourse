import { prisma } from '../config/db.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import  {generateToken}  from '../utils/generateToken.js';

const register = async(req, res) => {
    const { name, email, password } = req.body;

    const userExists = await prisma.user.findUnique({where: {email: email}});

    if(userExists) {
        return res.status(404).json({message: "User already exists"});
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword
        }
    });

    const token = generateToken(user.id, res);

    res.json({
        status: "User Created",
        data: {
            user: {
                id: user.id,
                name: name,
                email: email
            }
        },
        token
    });
    
};

const login = async(req, res) => {
   const { email, name, password } = req.body;

   const user = await prisma.user.findUnique({where: { email: email }});

   console.log(user);

   if(!user) {
        res.json({ message: "User doesn't exist"});
   }

   const isPasswordValid = bcrypt.compare(password, user.password);

   if(!isPasswordValid) {
        res.json({message: "Password or email is not valid"});
   }

    const token = generateToken(user.id, res);

    res.status(201).json({
        status: "success",
        data: {
            user: {
                id: user.id,
                email: email,
                name: name
            }
        },
        token
    })
};

const logout = async(req, res) => {
    res.cookie("jwt", "", {
        httpOnly: true,
        expires: new Date(0)
    });

    res.status(200).json({
        status: "success",
        message: "Logged out successfully"
    });
}

export { register, login, logout };