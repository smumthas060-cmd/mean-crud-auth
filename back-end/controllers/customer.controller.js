const Customer = require('../models/customer.js');
const sendOtp = require('../utils/sendOtp.js')
const jwt = require('jsonwebtoken');
require('dotenv').config();
const bcrypt = require('bcrypt');
const OTP = require('../models/otp.js');


const postLogin = async (req, res) => {
    console.log('from login backend');

    try {
        console.log('from login backend');

        const { email, password } = req.body;
        const customer = await Customer.findOne({ email: email });
        if (!customer) {
            return res.status(404).json({ message: "customer not found" });

        }

        if (customer.password !== password) {
            return res.status(404).json({ message: "Invalid Password" });
        }

        const payload = {
            userId: customer._id,
            userName: customer.email
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET_KEY);
        res.status(200).json({ message: "success", token, customer });

    } catch (error) {
        res.status(500).json({ message: "An error occured", error: error });

    }
};


const postSignin = async (req, res) => {
    try {
        console.log("sdfghj");
        const { name, email, phone, password } = req.body;
        const existing = await Customer.findOne({ email });
        if (existing) {
            return res.status(400).json({ message: "User already Exists!!!" })
        }
        const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
        const expiry = Date.now() + 5 * 60 * 1000;
        await OTP.create({
            email,
            otp: otpCode,
            createdAt: Date.now(),
            expiredAt: expiry,
            name,
            phone,
            password
        })
        await sendOtp(email, otpCode);

        // const hashedPassword = await bcrypt.hash(password, 10);
        // const newCustomer = await Customer.create({
        //     name,
        //     email,
        //     phone,
        //     password: hashedPassword
        // });
        // res.status(200).json({message: "successfully Signed"});

        res.status(200).json({ message: "OTP sent to email, verify to complete signup" });
    } catch (error) {
        res.status(500).json({ message: error.message });

    }

};

const verifyOtp = async (req, res) => {
    try {
        const { name, email, phone, password, otp } = req.body;
        if (!email || !otp) {
            return res.status(400).json({ msg: "Email & OTP required" });
        }
        const otpRecord = await OTP.findOne({ email, otp });
        if (!otpRecord) {
            return res.json({ message: 'Invalid  or expired OTP' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newCustomer = await Customer.create({
            name,
            email,
            phone,
            password: hashedPassword
        });
        // await newCustomer.save();
        await OTP.deleteMany({ email });
        console.log(newCustomer);
        res.status(200).json({ message: "successfully Signed" });

    } catch (error) {
        res.status(500).json({ message: "An error occured", error: error });

    }
}

const getAllCustomer = async (req, res) => {
    try {
        console.log("getAllCustomer");
        const customer = await Customer.find();
        console.log("Authenticated user:", req.user);
        res.status(200).json(customer)
    } catch (error) {
        res.status(500).json({ message: "An error occured", error: error });
    }
};

const getCustomer = async (req, res) => {
    try {
        const id = req.params.id;
        const customer = await Customer.findOne({ _id: id });
        res.status(200).json(customer)
    } catch (error) {
        res.status(500).json({ message: "An error occured", error: error });
    }
};

const postAddCustomer = async (req, res) => {
    try {
        const customer = new Customer(req.body);
        console.log(req.body);
        const savedCustomer = customer.save();
        res.status(200).json(savedCustomer)
    } catch (error) {
        res.status(500).json({ message: "An error occured", error: error });
    }
};


const putEditCustomer = async (req, res) => {
    try {
        console.log("somethin happen");

        const id = req.params.id;
        const customer = req.body;
        const updatedCustomer = await Customer.findOneAndUpdate(
            {
                _id: id
            },
            {
                $set: customer
            },
            {
                new: true
            }
        );
        if (!customer) return res.status(404).send('Customer not found');
        res.status(200).json(updatedCustomer)
    } catch (error) {

        res.status(500).json({ message: "An error occured", error: error });
    }
};

const deleteCustomer = async (req, res) => {
    try {
        const id = req.params.id;
        let deletedCustomer = await Customer.deleteOne({ _id: id });
        res.status(200).json(deletedCustomer)
    } catch (error) {
        res.status(500).json({ message: "An error occured", error: error });
    }
};


module.exports = {
    postLogin,
    postSignin,
    verifyOtp,
    getAllCustomer,
    getCustomer,
    postAddCustomer,
    putEditCustomer,
    deleteCustomer,


}