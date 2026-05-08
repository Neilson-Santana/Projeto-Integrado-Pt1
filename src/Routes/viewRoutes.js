const express = require('express');
const router = express.Router();
const viewController = require('../controllers/viewController');

router.get('/doacoes-detalhadas', viewController.getResumoDoacoes);

router.get('/turmas-responsaveis', viewController.getResumoTurmas);

router.get('/progresso-metas', viewController.getResumoMetas);

module.exports = router;