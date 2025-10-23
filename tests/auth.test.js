// Tests unitaires pour l'authentification
const request = require('supertest');
const app = require('../app');

describe('Authentication Tests', () => {
    test('POST /auth/login - Login réussi', async () => {
        const response = await request(app)
            .post('/auth/login')
            .send({
                username: 'admin',
                password: 'password'
            });
        
        expect(response.status).toBe(200);
        expect(response.body.token).toBeDefined();
    });

    test('POST /auth/login - Login échoué', async () => {
        const response = await request(app)
            .post('/auth/login')
            .send({
                username: 'wrong',
                password: 'wrong'
            });
        
        expect(response.status).toBe(401);
    });
});
