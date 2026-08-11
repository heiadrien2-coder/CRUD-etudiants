// app.js
// Point d'entrée de l'application
require('dotenv').config();
const express = require('express');
const path = require('path');
const etudiantRoutes = require('./routes/etudiantRoutes');
const etudiantApiRoutes = require('./routes/etudiantApiRoutes');

const app = express();

// Configuration du moteur de template EJS (View)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middlewares
app.use(express.urlencoded({ extended: true })); // pour lire les données des formulaires (formulaires HTML)
app.use(express.json()); // pour lire les données JSON (Postman)
app.use(express.static(path.join(__dirname, 'public')));

// Redirection de la racine vers /etudiants
app.get('/', (req, res) => res.redirect('/etudiants'));

// Routes web (HTML, EJS)
app.use('/etudiants', etudiantRoutes);

// Routes API (JSON, pour Postman)
app.use('/api/etudiants', etudiantApiRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});