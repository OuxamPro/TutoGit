const express = require('express');
const app = express();

// Configuration de base
app.use(express.json());

// Route principale
app.get('/', (req, res) => {
    res.json({ message: 'API de démonstration Git' });
});

// Route d'authentification
app.post('/auth/login', (req, res) => {
    const { username, password } = req.body;
    
    if (username === 'admin' && password === 'password') {
        res.json({ token: 'fake-jwt-token', user: { username } });
    } else {
        res.status(401).json({ error: 'Identifiants invalides' });
    }
});

// Route des profils utilisateur
app.get('/users/:id', (req, res) => {
    const { id } = req.params;
    res.json({ 
        id, 
        username: 'demo_user', 
        email: 'demo@example.com',
        createdAt: new Date().toISOString()
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});
