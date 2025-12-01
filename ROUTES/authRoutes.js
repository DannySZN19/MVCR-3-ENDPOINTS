
const express = require('express');
const {
  handleUpdateProfile,
  handleChangePassword,
  handleDeleteAccount,
} = require('../CONTROLLERS/authCtrl');

const router = express.Router();

// UPDATE PROFILE
router.patch('/update-profile', handleUpdateProfile);

// CHANGE PASSWORD
router.patch('/change-password', handleChangePassword);

// DELETE ACCOUNT
router.delete('/delete-account/', handleDeleteAccount);

module.exports = router;