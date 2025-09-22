require('dotenv').config();
const jwt = require('jsonwebtoken');



const getVerifyAuth = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    console.log("Auth Header: ", req.headers.authorization);

    if (!authHeader || !authHeader.startsWith('Bearer')) {
        return res.status(400).json({ message: "user no authorized" });
    }

    const token = authHeader.split(' ')[1];
    try {
        console.log(token);
        
        const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);
        console.log("decode:", decode);
        
        req.body = {...req.body,decode:decode}; 
        console.log("fomr jwt body decode:", req.body);

        req.user =decode;
        console.log("fomr jwt auth");
        
        next();

    } catch (error) {
        return res.status(500).json({ message: 'user not authorized' })
    }
};

const getVerifyAdmin = (req, res, next) => {
    console.log('getVerifyAdmin');
    
    const authHeader = req.headers.authorization;
    console.log("Auth Header:", authHeader);
    
    const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>
    console.log('token in auth',token);
    
    if (!token) return res.status(401).json({ message: "Unauthorized: No token" });

    jwt.verify(token, process.env.JWT_SECRET_KEY, (err, decoded) => {
        if (err) return res.status(403).json({ message: "Forbidden: Invalid token" });
        if (decoded.role !== "admin") return res.status(403).json({ message: "Forbidden: Not admin" });
        req.admin = decoded; // store decoded info in request
        next();
    });
};

module.exports = {
    getVerifyAuth,
    getVerifyAdmin
}