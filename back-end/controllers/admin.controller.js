const Customer = require('../models/customer');
const jwt = require('jsonwebtoken')
require('dotenv').config();


require('dotenv').config();

const adminLogin = async (req, res) => {
    try {
        console.log("dfghjk");

        const { email, password } = req.body;
        console.log(req.body);

        if (process.env.ADMIN_EMAIL !== email) {
            console.log("email Invalid");

            return res.status(401).json({ message: "Invalid admin" });
        }
        if (process.env.ADMIN_PASSWORD !== password) {
            return res.status(401).json({ message: "Incorrect password" });
        }
        const token = jwt.sign(
            {email, role: "admin"},
            process.env.JWT_SECRET_KEY ,
            
        )
        console.log(token);
        
        res.status(200).json({ message: "Success", token: token })

    } catch (error) {
        res.status(500).json({ message: "An error occured", error: error });
    }
}

const getUsers = async (req, res) => {
    try {

        const customers = await Customer.find();
        res.status(200).json(customers)

    } catch (error) {
        res.status(500).json({ message: "An error occured", error: error });
    }
}

module.exports = {
    adminLogin,
    getUsers
}