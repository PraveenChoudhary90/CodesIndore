const express  =require("express");
const route = express.Router();

const UserController = require("../Controller/UserController");

route.post("/signup", UserController.Insertdata);
route.get("/display" , UserController.DisplayUser)
route.post("/login" , UserController.Login);
route.get("/userjwt", UserController.UserAthunitication);
route.post("/reset", UserController.ResetPassword);



module.exports = route;