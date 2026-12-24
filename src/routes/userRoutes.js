const express = require("express");
const Routes = express.Router();

Routes.post("/register", Register);
Routes.post("/login", login);


module.exports = Routes;
