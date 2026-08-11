// routes/etudiantApiRoutes.js
// Routes API pures en JSON (pour Postman)
const express = require('express');
const router = express.Router();
const EtudiantController = require('../controllers/etudiantController');

router.get('/', EtudiantController.apiGetAll);       // GET    /api/etudiants
router.get('/:id', EtudiantController.apiGetOne);    // GET    /api/etudiants/:id
router.post('/', EtudiantController.apiCreate);       // POST   /api/etudiants
router.put('/:id', EtudiantController.apiUpdate);     // PUT    /api/etudiants/:id
router.delete('/:id', EtudiantController.apiDelete);  // DELETE /api/etudiants/:id

module.exports = router;