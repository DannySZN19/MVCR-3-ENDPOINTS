
// UPDATE PROFILE
const handleUpdateProfile = (req, res) => {
  const { name, phone } = req.body;

  if (!name || !phone) {
    return res.status(400).json({ message: "Name and phone are required" });
  }

  return res.status(200).json({ message: "Profile updated successfully" });
};


// CHANGE PASSWORD
const handleChangePassword = (req, res) => {
  const { oldPassword, newPassword } = req.body;

  if (!oldPassword || !newPassword) {
    return res
      .status(400)
      .json({ message: "Old password and new password are required" });
  }

  if (newPassword.length < 6) {
    return res
      .status(400)
      .json({ message: "New password must be at least 6 characters long" });
  }

  return res.status(200).json({ message: "Password changed successfully" });
};


// DELETE ACCOUNT
const handleDeleteAccount = (req, res) => {
  const { Id } = req.body;

  if (!Id) {
    return res.status(400).json({ message: 'User ID is required'});
  }

  return res.status(200).json({ message: `Account with ID ${Id} deleted successfully` });
};


// EXPORT ALL
module.exports = {
  handleUpdateProfile,
  handleChangePassword,
  handleDeleteAccount
};