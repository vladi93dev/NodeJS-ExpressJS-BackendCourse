import jwt from 'jsonwebtoken';
import { prisma } from '../config/db.js';

const authMiddleware = async(req, res, next) => {
    console.log('Middleware added');

    let token;

    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    } else if(req.cookies?.jwt) { 
        token = req.cookies.jwt;
    }

    if(!token) {
        return res.status(401).json({ message: 'User not authorized, no token found'});
    } 

    try {
        const decoded = jwt.verify(token, process.env.TOKEN_SECRET);

        console.log(decoded);
        
        const user = await prisma.user.findUnique({where: {
            id: decoded.id
        }});

        if(!user) {
            return res.status(400).json({message: 'User no longer exists'});
        }

        req.user = user;    
        next();
    } catch(error) {
        res.json({message: `Authorization failed: ${error}`});
    }
    
};


export default authMiddleware;

