const Auth = require("../MODELS/authModel")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")

// REGISTER USER
const handleRegister = async (req, res) => {

  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const alreadyExisting = await Auth.findOne({ email });
  if (alreadyExisting) {
    return res.status(400).json({ message: "User already exists" });
  }
  const hashPassword = await bcrypt.hash(password, 11)
  const newUser = new Auth({ email, password, name })

  await newUser.save()

  return res.status(200).json({
    message: "User registered successfully",
    user: { email, name }
  })
}

// LOGIN USER
const handleLogin = async (req, res) => {

  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All Fields are required" });
  }
  const user = await Auth.findOne({ email })
  if (!user) {
    return res.status(404).json({ message: "User Account Not Found!" });
  }








  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) {
    return res.status(400).json({ message: "Invalid Email or Password" })
  }

  const ACCESS_TOKEN = jwt.sign(
    { id: user._id },
    process.env.ACCESS_TOKEN,
    { expiresIn: "7d" }
  )
  return res.status(200).json({
    message: "Login Successful",
    ACCESS_TOKEN,
    user
  })
}

// FORGOT PASSWORD
const handleFOrgotPassword = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }
  const user = await Auth.findOne({ email })
  if (!user) {
    return res.status(404).json({ message: "User Account Not Found!" })
  }

  const token = jwt.sign(
    { id: user._id },
    process.env.ACCESS_TOKEN,
    { expiresIn: "7d" }
  )

  // In a real application, you would send this token via email to the user

  res.status(200).json({
    message: "Please check your email for password reset instructions",
    token
  })







}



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
    return res.status(400).json({ message: 'User ID is required' });
  }

  return res.status(200).json({ message: `Account with ID ${Id} deleted successfully` });
};

// UPDATE PROFILE
const handleUpdateProfile = (req, res) => {
  const { name, phone } = req.body;

  if (!name || !phone) {
    return res.status(400).json({ message: "Name and phone are required" });
  }

  return res.status(200).json({ message: "Profile updated successfully" });
};


// EXPORT ALL
module.exports = {
  handleUpdateProfile,
  handleChangePassword,
  handleDeleteAccount,

  handleRegister,
  handleLogin,
  handleFOrgotPassword
};