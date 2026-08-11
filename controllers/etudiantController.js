// controllers/etudiantController.js
// CONTROLLER : reçoit les requêtes, appelle le Model, renvoie une View
const EtudiantModel = require('../models/etudiantModel');

const EtudiantController = {

    // Afficher la liste de tous les étudiants
    index: async (req, res) => {
        try {
            const etudiants = await EtudiantModel.getAll();
            res.render('list', { etudiants });
        } catch (err) {
            console.error(err);
            res.status(500).send('Erreur serveur');
        }
    },

    // Afficher le formulaire d'ajout
    showAddForm: (req, res) => {
        res.render('add');
    },

    // Traiter l'ajout d'un étudiant
    create: async (req, res) => {
        try {
            const { nom, prenom, email, age } = req.body;
            await EtudiantModel.create(nom, prenom, email, age);
            res.redirect('/etudiants');
        } catch (err) {
            console.error(err);
            res.status(500).send('Erreur lors de l\'ajout');
        }
    },

    // Afficher le formulaire de modification
    showEditForm: async (req, res) => {
        try {
            const etudiant = await EtudiantModel.getById(req.params.id);
            if (!etudiant) return res.status(404).send('Étudiant introuvable');
            res.render('edit', { etudiant });
        } catch (err) {
            console.error(err);
            res.status(500).send('Erreur serveur');
        }
    },

    // Traiter la modification d'un étudiant
    update: async (req, res) => {
        try {
            const { nom, prenom, email, age } = req.body;
            await EtudiantModel.update(req.params.id, nom, prenom, email, age);
            res.redirect('/etudiants');
        } catch (err) {
            console.error(err);
            res.status(500).send('Erreur lors de la modification');
        }
    },

    // Supprimer un étudiant
    delete: async (req, res) => {
        try {
            await EtudiantModel.delete(req.params.id);
            res.redirect('/etudiants');
        } catch (err) {
            console.error(err);
            res.status(500).send('Erreur lors de la suppression');
        }
    },

    // ===== VERSION API (réponses JSON, pour Postman) =====

    // GET /api/etudiants - liste tous les étudiants
    apiGetAll: async (req, res) => {
        try {
            const etudiants = await EtudiantModel.getAll();
            res.status(200).json(etudiants);
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Erreur serveur' });
        }
    },

    // GET /api/etudiants/:id - un seul étudiant
    apiGetOne: async (req, res) => {
        try {
            const etudiant = await EtudiantModel.getById(req.params.id);
            if (!etudiant) return res.status(404).json({ error: 'Étudiant introuvable' });
            res.status(200).json(etudiant);
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Erreur serveur' });
        }
    },

    // POST /api/etudiants - créer un étudiant
    apiCreate: async (req, res) => {
        try {
            const { nom, prenom, email, age } = req.body;
            if (!nom || !prenom || !email) {
                return res.status(400).json({ error: 'nom, prenom et email sont obligatoires' });
            }
            const etudiant = await EtudiantModel.create(nom, prenom, email, age);
            res.status(201).json(etudiant);
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Erreur lors de la création' });
        }
    },

    // PUT /api/etudiants/:id - modifier un étudiant
    apiUpdate: async (req, res) => {
        try {
            const existant = await EtudiantModel.getById(req.params.id);
            if (!existant) return res.status(404).json({ error: 'Étudiant introuvable' });

            const { nom, prenom, email, age } = req.body;
            const etudiant = await EtudiantModel.update(req.params.id, nom, prenom, email, age);
            res.status(200).json(etudiant);
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Erreur lors de la modification' });
        }
    },

    // DELETE /api/etudiants/:id - supprimer un étudiant
    apiDelete: async (req, res) => {
        try {
            const existant = await EtudiantModel.getById(req.params.id);
            if (!existant) return res.status(404).json({ error: 'Étudiant introuvable' });

            await EtudiantModel.delete(req.params.id);
            res.status(200).json({ message: 'Étudiant supprimé avec succès' });
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Erreur lors de la suppression' });
        }
    }
};

module.exports = EtudiantController;