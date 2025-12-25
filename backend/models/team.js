// Import mongoose module
const mongoose = require("mongoose");
// Create match schema
const teamSchema = mongoose.Schema({
    name: String,
    owner: String,
    foundation: Number,
    playersId: [
        {
            Type: mongoose.Schema.Types.ObjectId,
            ref: "player"
        }
    ]
});

// Create model name
const team = mongoose.model("Team", teamSchema);

// Export Match model
module.exports = team;