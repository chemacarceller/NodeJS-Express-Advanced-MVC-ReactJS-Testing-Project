const ApiController = require('../MVC/controllers/apiController');
const express = require('express');
const router = express.Router();
const apiController = new ApiController();
router.post('/reproduce', (req, res) => apiController.reproduce(req, res));
module.exports = router;