// routes/customer.js
const express = require('express');
const router = express.Router();
const {
  postLogin,
  postSignin,
  getAllCustomer,
  getCustomer,
  postAddCustomer,
  putEditCustomer,
  deleteCustomer,
  verifyOtp,
} = require('../controllers/customer.controller');


const { getVerifyAuth } = require('../middlewares/jwt.authentication')

// ✅ DEFINE STATIC ROUTES FIRST

router.post('/login', postLogin);
router.post('/signin', postSignin);
router.post('/verify-Otp',verifyOtp);
// router.post('/adminLogin', adminLogin)

// router.get('/verify_token', getVerifyAuth);

router.get('/', getVerifyAuth, getAllCustomer);
router.post('/', getVerifyAuth, postAddCustomer);

// ✅ DEFINE PARAMETERIZED ROUTES LAST

router.get('/:id', getVerifyAuth, getCustomer);
router.put('/:id', getVerifyAuth, putEditCustomer);
router.delete('/:id', getVerifyAuth, deleteCustomer);

module.exports = router;
