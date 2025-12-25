// Import mongoose module
const mongoose = require("mongoose");
// Create match schema
const playerSchema = mongoose.Schema({
    name: String,
    position: String,
    nbr: Number,
    age: Number,
    tId: {
        Type: mongoose.Schema.Types.ObjectId,
        red: "Team"
    }
});

// Create model name
const player = mongoose.model("Player", playerSchema);

// Export Match model
module.exports = player;