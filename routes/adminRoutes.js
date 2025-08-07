const express = require('express');
routes = express.Router();
const adminController = require('../controller/adminController');

routes.post("/add",adminController.addAdmin);
routes.get("/pending",adminController.getPendingUser);
routes.put("/approve/:id",adminController.getApprovedUser)

module.exports = routes;