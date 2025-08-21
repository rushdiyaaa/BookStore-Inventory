const dotenv = require("dotenv").config({path : './config.env'});

const app = require('./app')

const mongoose = require('mongoose');

const DB = process.env.DATABASE

mongoose.connect(DB , {

}).then(() => {
    console.log('DB connection successfull')
})


//START SERVER
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`app is running on port ${PORT}`);
});