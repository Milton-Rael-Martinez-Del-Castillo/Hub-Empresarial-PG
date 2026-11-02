const express = require('express');
const auth = require('../middleware/auth');
const umaController = require('../controllers/umaController');

const router = express.Router();

// Publico: enviar solicitud UMA
router.post('/solicitudes', umaController.submitSolicitud);

// Publico: listar casos de exito UMA
router.get('/casos', umaController.getCasos);

// Protegido (solo admin con JWT)
router.get('/solicitudes', auth, umaController.getSolicitudes);
router.delete('/solicitudes/:id', auth, umaController.deleteSolicitud);

// CRUD de casos de exito UMA (protegido)
router.post('/casos', auth, umaController.createCaso);
router.put('/casos/:id', auth, umaController.updateCaso);
router.delete('/casos/:id', auth, umaController.deleteCaso);

module.exports = router;