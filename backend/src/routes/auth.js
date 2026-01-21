const express = require('express');
const router = express.Router();
const { login, getMe } = require('../controllers/auth');
const { authenticate } = require('../middleware/auth');

router.post('/login', login);
router.get('/me', authenticate, getMe);

module.exports = router;
