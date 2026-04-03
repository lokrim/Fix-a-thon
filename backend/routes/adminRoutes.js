const express = require('express');
var router = express.Router()
var adminController = require('../controllers/adminController');
router.get('/users', adminController.getAllUsers)
router.get('/workspaces', adminController.getAllWorkspaces);
router.get('/tasks', adminController.getAllTasks);

module.exports = router
