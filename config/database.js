// Configuration pour le déploiement
const config = {
    development: {
        port: 3000,
        database: 'mongodb://localhost:27017/git_demo_dev',
        logLevel: 'debug'
    },
    production: {
        port: process.env.PORT || 8080,
        database: process.env.DATABASE_URL,
        logLevel: 'info'
    }
};

module.exports = config[process.env.NODE_ENV || 'development'];
