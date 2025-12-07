const request = require('supertest');
const app = require('./server');

describe('GET /api/messages', () => {
    it('responds with json', async () => {
        const response = await request(app)
            .get('/api/messages')
            .expect('Content-Type', /json/)
            .expect(200);

        expect(response.body).toEqual({ message: 'Hello from Express Backend!' });
    });
});
