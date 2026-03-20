import jwt from 'jsonwebtoken';

export const generateToken = (userId, res) => {
    const payload = { id: userId };

    const token = jwt.sign(payload, process.env.TOKEN_SECRET, {
        expiresIn: process.env.TOKEN_EXPIRES_IN
    });
    
    res.cookie("jwt", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: (1000 * 60 * 60 * 24 * 7) 
    });
    
    return token;
}



