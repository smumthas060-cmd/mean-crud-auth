const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const customerRoutes = require('./routes/customer.js')
const adminRoutes = require('./routes/admin')


const app = express();

app.use(cors());
app.use(express.json())
app.use('/api/customers', customerRoutes)
app.use('/api/admin', adminRoutes)



const PORT = 3001;

app.get('/', (req , res) =>{
    res.json({message : 'Success'});
})

app.listen(PORT, (error) => {
    if (!error)
        console.log("Server successfully running at port:", PORT);

    else
        console.log("Error occures!!!", error);
});

mongoose.connect('mongodb://localhost:27017/Login ')
.then(() => { 
    console.log("✅ Connected to the database!");
    
}).catch((error) => {
    console.error("❌ Connection failed:",error.message)

    
})



