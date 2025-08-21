const express = require("express");
const app = express();
const cors = require("cors");



const BookRoute = require("./routes/BookRoute")

app.use(cors());

app.use(express.json());

//ROUTES
app.use("/api/books", BookRoute);

module.exports= app


