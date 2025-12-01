const mongoose = require("mongoose")

const authSchema = mongoose.Schema({
    email: {type: String, required: true,},
    password: {type: String, required: true},
    name: {type: String, required: true}
})

const Auth = mongoose.model("Auth", authSchema)

module.exports = Auth