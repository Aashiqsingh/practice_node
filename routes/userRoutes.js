const express = require('express');
routes = express.Router();
const userController = require('../controller/userController');

routes.post("/add",userController.addUser);
routes.post("/login",userController.loginUser);

module.exports = routes;