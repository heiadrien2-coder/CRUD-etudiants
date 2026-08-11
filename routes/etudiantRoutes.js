// routes/etudiantRoutes.js
// ROUTES : associe chaque URL à une méthode du Controller
const express = require('express');
const router = express.Router();
const EtudiantController = require('../controllers/etudiantController');

router.get('/', EtudiantController.index);              // Liste (READ)
router.get('/add', EtudiantController.showAddForm);      // Formulaire ajout
router.post('/add', EtudiantController.create);          // Traitement ajout (CREATE)
router.get('/edit/:id', EtudiantController.showEditForm); // Formulaire modification
router.post('/edit/:id', EtudiantController.update);      // Traitement modification (UPDATE)
router.post('/delete/:id', EtudiantController.delete);    // Suppression (DELETE)

module.exports = router;
