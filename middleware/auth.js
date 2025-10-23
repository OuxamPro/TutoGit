// Middleware d'authentification
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Token d\'accès requis' });
    }

    // Simulation de vérification JWT
    if (token === 'fake-jwt-token') {
        req.user = { id: 1, username: 'admin' };
        next();
    } else {
        res.status(403).json({ error: 'Token invalide' });
    }
};

module.exports = { authenticateToken };
