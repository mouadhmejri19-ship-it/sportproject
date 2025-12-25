// Import mongoose module
const mongoose = require("mongoose");
// Create match schema
const matchSchema = mongoose.Schema({
    scoreOne: Number,
    scoreTwo: Number,
    teamOne: String,
    teamTwo: String
});

// Create model name
const match = mongoose.model("Match", matchSchema);

// Export Match model
module.exports = match;