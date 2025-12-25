// Import express module
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
// sportDB : DB Name
// mongodb://127.0.0.1:27017 : Base URL MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/sportDB');


// Creates express app
const app = express();

// App Configuration
app.use(cors());
// Send JSON response to FE
app.use(express.json());
// Get Object from Req
app.use(express.urlencoded({ extended: true }));
app.use('myshortCut', express.static)


const secretKey = 'your-secret-key';  
app.use(session({  
secret: secretKey,  
}));

// Import models
const Match = require("./models/match");
const Team = require("./models/team");
const Player = require("./models/player");
const User = require("./models/user");
const Stade = require("./models/stadium");

// DB Simulation
let matches = [
    { id: 1, teamOne: 'FCB', teamTwo: 'RM', scoreOne: '2', scoreTwo: '1' },
    { id: 2, teamOne: 'MC', teamTwo: 'FCB', scoreOne: '0', scoreTwo: '3' },
    { id: 3, teamOne: 'PSG', teamTwo: 'MC', scoreOne: '1', scoreTwo: '1' }
];

// Traitement Logique des Reqs

// Match Services
// Business Logic : Get All Matches
app.get("/matches", (req, res) => {
    console.log("Business Logic : Get All Matches");
    Match.find().then(
        (data) => {
            console.log("Here is data from matches collection", data);
            res.json({ tab: data, nbr: data.length });
        }
    )

});

// Business Logic : Get Match By ID
app.get("/matches/:id", (req, res) => {
    console.log("Business Logic : Get Match by ID");
    let matchId = req.params.id;
    console.log("Here is ID", matchId);
    Match.findById(matchId).then(
        (data) => {
            console.log("Here is data from matches collection", data);
            if (data) {
                res.json({ obj: data })
            } else {
                res.json({ msg: "Match not found!" });
            }

        }
    )






});

// Business Logic : Delete Match
app.delete("/matches/:id", (req, res) => {
    console.log("Business Logic : Delete Match By ID", req.params.id);
    Match.deleteOne({ _id: req.params.id }).then(
        (deleteRes) => {
            console.log("Here is response from DB after delete", deleteRes);
            if (deleteRes.deletedCount == 1) {
                res.json({ msg: "Delete with success", isDeleted: true });
            } else {
                res.json({ msg: `Match N° ${req.params.id} not found to delete`, isDeleted: false });
            }
        }
    )

});

// Business Logic : Add New Match
app.post("/matches", (req, res) => {
    console.log("Business Logic : Add Matche", req.body);
    let matchObj = new Match(req.body);
    matchObj.save();
    res.json({ msg: "Added with success!" });
});

// Business Logic : Search Matches By Team Name SOL 1
// app.post("/matches/searchMtaches", (req, res) => {
//     console.log("Business Logic : Search Matches By Team Name");
//     let teamName = req.body.name;
//     console.log("Here is object", teamName);
//     let result = [];
//     for (let i = 0; i < matches.length; i++) {
//         if (matches[i].teamOne == teamName || matches[i].teamTwo == teamName) {
//             result.push(matches[i]);
//         }
//     }
//     if (result.length > 0) {
//         res.json({ tab: result });
//     } else {
//         res.json({ msg: "No matches found !" });
//     }
// });

// Business Logic : Search Matches By Team Name SOL 2
app.get("/matches/searchMatches/:name", (req, res) => {
    console.log("Business Logic : Search Matches By Team Name", req.params.name);
    let teamName = req.params.name;
    console.log("Here is object", teamName);
    let result = [];
    for (let i = 0; i < matches.length; i++) {
        if (matches[i].teamOne == teamName || matches[i].teamTwo == teamName) {
            result.push(matches[i]);
        }
    }
    if (result.length > 0) {
        res.json({ tab: result });
    } else {
        res.json({ msg: "No matches found !" });
    }
});

// Business Logic : Edit Matche
app.put("/matches", (req, res) => {
    console.log("Business Logic : Edit Match", req.body);
    let newMatch = req.body;
    Match.updateOne({ _id: newMatch._id }, newMatch).then(
        (updateRes) => {
            console.log("Here is response after update match", updateRes);
            if (updateRes.nModified == 1) {
                res.json({ msg: "Edited With Success !" })
            } else {
                res.json({ msg: "Not Edited !" })
            }

        }
    )
});

// Business Logic : Search Matches By Team Name SOL 1
app.post("/matches/searchMatches", (req, res) => {
    console.log("Business Logic : Search Matches By Team Name");
    let teamName = req.body.teamName;
    console.log("Here is object", teamName);
    let result = [];
    for (let i = 0; i < matches.length; i++) {
        if (matches[i].teamOne == teamName || matches[i].teamTwo == teamName) {
            result.push(matches[i]);
        }
    }
    if (result.length > 0) {
        res.json({ tab: result });
    } else {
        res.json({ msg: "No matches found !" });
    }
});

let players = [
    { id: 1, name: 'Messi', age: 30, position: 'Gauche', teamId: 1 },
    { id: 2, name: 'Ronaldo', age: 32, position: 'Droit', teamId: 1 },
    { id: 3, name: 'Ronaldino', age: 40, position: 'Attaquant', teamId: 2 },
    { id: 4, name: 'Leonardo', age: 30, position: 'Gauche', teamId: 1 },
    { id: 5, name: 'Selva', age: 32, position: 'Droit', teamId: 1 },
    { id: 6, name: 'Mouadh', age: 40, position: 'Attaquant', teamId: 2 }
];

// Player Service

// / Business Logic : Search Player By Name

app.get("/players/searchPlayerByName/:name", (req, res) => {
    console.log("Business Logic : Search Player By Name", req.params.name);
    // Search Player
    let foundPlayer;
    for (let i = 0; i < players.length; i++) {
        if (players[i].name == req.params.name) {
            foundPlayer = players[i];
            break;
        }
    }
    console.log("Here is found player", foundPlayer);
    if (foundPlayer) {
        let foundTeam;
        for (let i = 0; i < teams.length; i++) {
            if (teams[i].id == foundPlayer.teamId) {
                foundTeam = teams[i];
                break;
            }
        }
        if (foundTeam) {
            res.json({ players: foundPlayer, teams: foundTeam });
        }
    }
    else {
        res.json({ msg: "Player not found!" });
    }
});

// Business Logic : Get All Players
app.get("/players", (req, res) => {
    console.log("Business Logic : Get All Players");
    Player.find().then(
        (data) => {
            console.log("Here is data from players collection", data);
            res.json({ tab: data, nbr: data.length });
        }
    )
});

// Business Logic : Get Player By ID
app.get("/players/:id", (req, res) => {
    console.log("Business Logic : Get Player by ID");
    let playerId = req.params.id;
    console.log("Here is ID", playerId);
    Player.findById(playerId).then(
        (data) => {
            console.log("Here is data from players collection", data);
            if (data) {
                res.json({ obj: data })
            } else {
                res.json({ msg: "Players not found!" });
            }

        }
    )
});

// Business Logic : Delete Player
app.delete("/players/:id", (req, res) => {
    console.log("Business Logic : Delete Player By ID", req.params.id);
    Player.deleteOne({ _id: req.params.id }).then(
        (deleteRes) => {
            console.log("Here is response from DB after delete", deleteRes);
            if (deleteRes.deletedCount == 1) {
                res.json({ msg: "Delete with success", isDeleted: true });
            } else {
                res.json({ msg: `Player N° ${req.params.id} not found to delete`, isDeleted: false });
            }
        }
    )
});

// Business Logic : Add New Player
app.post("/players", (req, res) => {
    // req.body = {name:..., age:..., position:..., nbr:..., teamId:.., '...'}
    console.log("Business Logic : Add Player", req.body);
    // Search team by Id
    Team.findById(req.body.teamId).then(
        (foundTeam) => {
            console.log("Here is found team from DB", foundTeam)
            // req.body = {name: .., position:.., nbr:.., teamId: '...'}
            let playerObj = new Player ({
                // model attribute : FE  value
                name:req.body.name,
                age:req.body.age,
                nbr:req.body.nbr,
                position:req.body.position,
                // tID: objectID
                tId: foundTeam._id
            });
            playerObj.save(
                (err,success) => {
                    console.log("Here is suucrss", success);
                    console.log("Here is error", err);
                    if (err) {
                        res.json({ msg: "Plaayer Not saved"});
                    } else {
                        // Affecter playerId into team (playerId = [....., ....., ....])
                        foundTeam.playerId.push(success._id);
                        foundTeam.save(); 
                        res.json({ msg: "Player saved with suucess"});
                    }
                }
            );
        }
    )
});

// Business Logic : Edit Player
app.put("/players", (req, res) => {
    console.log("Business Logic : Edit Player");
    let newPlayer = req.body;
    Player.updateOne({ _id: newPlayer._id }, newPlayer).then(
        (updateRes) => {
            console.log("Here is response after update player", updateRes);
            if (updateRes.nModified == 1) {
                res.json({ msg: "Edited With Success !" })
            } else {
                res.json({ msg: "Not Edited !" })
            }

        }
    )
});


let teams = [
    { id: 1, name: 'EST', owner: 'Owner 1', foundation: 1950, players: [1, 2] },
    { id: 2, name: 'CA', owner: 'Owner 2', foundation: 1960, players: [3, 4] },
    { id: 3, name: 'CSS', owner: 'Owner 3', foundation: 1970, players: [5, 6] }
];
// Team Service
// Business Logic : Get All Teams
app.get("/teams", (req, res) => {
    console.log("Business Logic : Get All Teams");
    Team.find().then(
        (data) => {
            console.log("Here is data from Teams collection", data);
            res.json({ tab: data, nbr: data.length });
        }
    )
});

// Business Logic : Get Team By ID
app.get("/teams/:id", (req, res) => {
    console.log("Business Logic : Get Team by ID");
    let teamId = req.params.id;
    console.log("Here is ID", teamId);
    Team.findById(teamId).then(
        (data) => {
            console.log("Here is data from Teams collection", data);
            if (data) {
                res.json({ obj: data })
            } else {
                res.json({ msg: "Teams not found!" });
            }

        }
    )
});

// Business Logic : Delete Team
app.delete("/teams/:id", (req, res) => {
    console.log("Business Logic : Delete Team By ID", req.params.id);
    Team.deleteOne({ _id: req.params.id }).then(
        (deleteRes) => {
            console.log("Here is response from DB after delete", deleteRes);
            if (deleteRes.deletedCount == 1) {
                res.json({ msg: "Delete with success", isDeleted: true });
            } else {
                res.json({ msg: `Team N° ${req.params.id} not found to delete`, isDeleted: false });
            }
        }
    )
});

// Business Logic : Add New Team
app.post("/teams", (req, res) => {
    console.log("Business Logic : Add Team", req.body);
    let teamObj = new Team(req.body);
    teamObj.save();
    res.json({ msg: "Added with success!" });
});

// Business Logic : Edit Team
app.put("/teams", (req, res) => {
    console.log("Business Logic : Edit Team");
    let newTeam = req.body;
    Team.updateOne({ _id: newTeam._id }, newTeam).then(
        (updateRes) => {
            console.log("Here is response after update Team", updateRes);
            if (updateRes.nModified == 1) {
                res.json({ msg: "Edited With Success !" })
            } else {
                res.json({ msg: "Not Edited !" })
            }

        }
    )
});

// / Business Logic : Search Team By Name

app.get("/teams/searchTeamsByName/:name", (req, res) => {
    console.log("Business Logic : Search Team By Name", req.params.name);
    // Search Team
    let foundTeam;
    for (let i = 0; i < teams.length; i++) {
        if (teams[i].name == req.params.name) {
            foundTeam = teams[i];
            break;
        }
    }
    console.log("Here is found Team", foundTeam);

    if (foundTeam) {
        let foundPlayers = [];
        for (let i = 0; i < foundTeam.players.length; i++) {
            let p = searchPlayerById(foundTeam.players[i])
            foundPlayers.push(p)
        }
        res.json({ teams: foundTeam, players: foundPlayers });
    }
    else {
        res.json({ msg: "Team not found!" });
    }
});


let users = [
    { firstName: 'Ahmed', lastName: 'Ahmed', email: "ahmed@gmail.com", pwd: "123456", phone: 21000000 },
    { firstName: 'Jihed', lastName: 'Jihed', email: "jihed@gmail.com", pwd: "123456", phone: 21000000 },
    { firstName: 'Amine', lastName: 'Amine', email: "amine@gmail.com", pwd: "123456", phone: 21000000 }
];
// Users Service
// Business Logic : Signup / Add New User
app.post("/users/signup", (req, res) => {
    console.log("Business Logic : Add User", req.body);
    let user = req.body;
    // check user by email to check email uniueness
    User.findOne({ email: user.email }).then(
        //  data : null or user object | data == search result
        (data) => {
            console.log("Here is data after search user by email", data);
            if (data) {
                res.json({ msg: "Email already exists", isAdded: false });
            } else {
                bcrypt.hash(req.body.pwd, 10).then(
                    (cryptedPwd) => {
                        console.log("Here is crypted pwd", cryptedPwd);
                        req.body.pwd = cryptedPwd;
                        let userObj = new User(req.body);
                        userObj.save();
                        res.json({ msg: "User added successfully !", isAdded: true });
                    }
                )

            }

        }
    )
});

// Business Logic : Login
// 0 => Invalid Email !
// 1 => Invalid pwd !
// 3 => Welcome
app.post("/users/login", (req, res) => {
    console.log("Business Logic : Login", req.body);
    //  Check if user exist by email
    User.findOne({email: req.body.email}).then(
        // Data : DB response (null or object)
        (data)=> {
            console.log("Here is found user by email", data);
         if (!data) {
            res.json({ msg: "0" });
         } else {
            // Check PWDs
            bcrypt.compare(req.body.pwd, data.pwd).then(
                (pwdResult)=> {
                    // pwdResult : comparaison des pwds (true or false)
                    console.log("Here is pwd result", pwdResult);
                    if (!pwdResult) {
                      res.json({ msg: "1" });  
                    } else {
                      res.json({ msg: "2", role: data.role });  
                    }
                }
            )

         }   
        }
    )
});


// DB Simulation
let stades = [
    { id: 1, name: 'Stade Rades', capacity: 6500, contry: 'Tunisie'},
    { id: 2, name: 'Stade Kebili', capacity: 7500, contry: 'Tunisie' },
    { id: 3, name: 'Stade Jerba', capacity: 2000, contry: 'Tunisie' }
];

// Traitement Logique des Reqs

// Stade Services
// Business Logic : Get All Stades
app.get("/stades", (req, res) => {
    console.log("Business Logic : Get All Stades");
    Stade.find().then(
        (data) => {
            console.log("Here is data from stades collection", data);
            res.json({ tab: data, nbr: data.length });
        }
    )

});

// Business Logic : Get Stade By ID
app.get("/stades/:id", (req, res) => {
    console.log("Business Logic : Get Stade by ID");
    let stadeId = req.params.id;
    console.log("Here is ID", stadeId);
    Stade.findById(stadeId).then(
        (data) => {
            console.log("Here is data from stades collection", data);
            if (data) {
                res.json({ obj: data })
            } else {
                res.json({ msg: "Stade not found!" });
            }

        }
    )


});

// Business Logic : Delete Stade
app.delete("/stades/:id", (req, res) => {
    console.log("Business Logic : Delete Stade By ID", req.params.id);
    Stade.deleteOne({ _id: req.params.id }).then(
        (deleteRes) => {
            console.log("Here is response from DB after delete", deleteRes);
            if (deleteRes.deletedCount == 1) {
                res.json({ msg: "Delete with success", isDeleted: true });
            } else {
                res.json({ msg: `Stade N° ${req.params.id} not found to delete`, isDeleted: false });
            }
        }
    )

});

// Business Logic : Add New Stade
app.post("/stades", (req, res) => {
    console.log("Business Logic : Add Stade", req.body);
    let stadeObj = new Stade(req.body);
    stadeObj.save();
    res.json({ msg: "Added with success!" });
});


// Business Logic : Edit Stade
app.put("/stades", (req, res) => {
    console.log("Business Logic : Edit Stade", req.body);
    let newStade = req.body;
    Stade.updateOne({ _id: newStade._id }, newStade).then(
        (updateRes) => {
            console.log("Here is response after update Stade", updateRes);
            if (updateRes.nModified == 1) {
                res.json({ msg: "Edited With Success !" })
            } else {
                res.json({ msg: "Not Edited !" })
            }

        }
    )
});


function searchPlayerById(id) {
    let player;
    for (let i = 0; i < players.length; i++) {
        if (players[i].id == id) {
            player = players[i];
            break;
        }
    }
    return player;
}


function generateId(Tab) {
    let max;
    if (Tab.length == 0) {
        max = 0;
    } else {
        max = Tab[0].id;
        for (let i = 0; i < Tab.length; i++) {
            if (Tab[i].id > max) {
                max = Tab[i].id;
            }

        }
    }
    return max + 1;
}

// Export app / Make app importable to other files
module.exports = app;