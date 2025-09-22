const express = require('express');
const router = express.Router();
const { adminLogin, getUsers } = require('../controllers/admin.controller.js')
const { getVerifyAdmin } = require('../middlewares/jwt.authentication.js')

router.post('/adminLogin',adminLogin )

router.get('/dashboard', getVerifyAdmin, getUsers)

module.exports = router;