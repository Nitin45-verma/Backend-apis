const express = require("express");
const { Register, login, profile } = require("../controllers/userAdd");
const auth = require("../middleware/auth");
const Routes = express.Router();

Routes.post("/register", Register);
Routes.post("/login", login);
Routes.get("/profile", auth,profile);

module.exports = Routes;
    