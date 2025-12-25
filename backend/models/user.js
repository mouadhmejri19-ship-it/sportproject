// Import mongoose module
const mongoose = require("mongoose");
// Create match schema
const userSchema = mongoose.Schema({
    firstName: String,
    lastName: String,
    email: String,
    pwd: String,
    phone: String,
    role: String
});

// Create model name
const user = mongoose.model("User", userSchema);

// Export Match model
module.exports = user;