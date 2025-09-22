const mongoose = require('mongoose');

const customerSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true
        },
        phone: {
            type: Number,
            required: true
        },
        password: {
            type: String,
            required: false
        },
    },
    { timestamps: true }
);

const Customer = mongoose.model('customer', customerSchema);

module.exports = Customer;