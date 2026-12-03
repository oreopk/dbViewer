const express = require('express');
const router = express.Router();
const controller = require('../controllers/controller');

router.get('/tables', controller.getListTable);
router.get('/table/row/:tableName', controller.getRows);
router.get('/connection', controller.getConnection);

module.exports = router;