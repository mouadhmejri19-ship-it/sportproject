// Import mongoose module
const mongoose = require("mongoose");
// Create stadium schema
const stadiumSchema = mongoose.Schema({
    name: String,
    capacity: Number,
    contry: String
});

// Create model name
const stade = mongoose.model("Stade", stadiumSchema);

// Export Stade model
module.exports = stade;