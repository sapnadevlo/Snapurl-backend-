const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { shorten, getMyUrls, deleteUrl } = require('../controllers/urlController');

router.post('/', auth, shorten);
router.get('/', auth, getMyUrls);
router.delete('/:id', auth, deleteUrl);

module.exports = router;  