const express = require('express');
const router = express.Router();
const configController = require('../controllers/configController');

router.get('/', configController.getConfigs);

router.get('/:id', configController.getConfigById);

router.post('/', configController.createConfig);

router.put('/:id', configController.updateConfig);

router.delete('/:id', configController.deleteConfig);

module.exports = router;