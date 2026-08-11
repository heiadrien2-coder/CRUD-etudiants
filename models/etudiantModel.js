// models/etudiantModel.js
// MODEL : contient toute la logique d'accès aux données (requêtes SQL)
const pool = require('../config/db');

const EtudiantModel = {

    // READ - Récupérer tous les étudiants
    getAll: async () => {
        const result = await pool.query('SELECT * FROM etudiants ORDER BY id ASC');
        return result.rows;
    },

    // READ - Récupérer un étudiant par son id
    getById: async (id) => {
        const result = await pool.query('SELECT * FROM etudiants WHERE id = $1', [id]);
        return result.rows[0];
    },

    // CREATE - Ajouter un étudiant
    create: async (nom, prenom, email, age) => {
        const result = await pool.query(
            'INSERT INTO etudiants (nom, prenom, email, age) VALUES ($1, $2, $3, $4) RETURNING *',
            [nom, prenom, email, age]
        );
        return result.rows[0];
    },

    // UPDATE - Modifier un étudiant
    update: async (id, nom, prenom, email, age) => {
        const result = await pool.query(
            'UPDATE etudiants SET nom = $1, prenom = $2, email = $3, age = $4 WHERE id = $5 RETURNING *',
            [nom, prenom, email, age, id]
        );
        return result.rows[0];
    },

    // DELETE - Supprimer un étudiant
    delete: async (id) => {
        await pool.query('DELETE FROM etudiants WHERE id = $1', [id]);
    }
};

module.exports = EtudiantModel;
