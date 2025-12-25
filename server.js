// Import app.js
const app = require('./backend/app');

// Listen to requests / http://localhost:3000
app.listen(3000, () => {
    console.log("Serveur is running on PORT 3000 ...");
});