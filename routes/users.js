// Routes pour la gestion des utilisateurs
const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');

// Route protégée pour obtenir le profil utilisateur
router.get('/profile', authenticateToken, (req, res) => {
    res.json({
        id: req.user.id,
        username: req.user.username,
        email: 'user@example.com',
        lastLogin: new Date().toISOString()
    });
});

// Route pour mettre à jour le profil
router.put('/profile', authenticateToken, (req, res) => {
    const { email, firstName, lastName } = req.body;
    
    res.json({
        message: 'Profil mis à jour avec succès',
        user: {
            id: req.user.id,
            username: req.user.username,
            email,
            firstName,
            lastName,
            updatedAt: new Date().toISOString()
        }
    });
});

module.exports = router;
