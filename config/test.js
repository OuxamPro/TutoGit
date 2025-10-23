// Configuration spécifique pour l'environnement de test
const testConfig = {
    port: 3001,
    database: 'mongodb://localhost:27017/git_demo_test',
    logLevel: 'debug',
    testMode: true,
    mockData: true
};

module.exports = testConfig;
