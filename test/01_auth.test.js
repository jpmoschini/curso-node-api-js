// const request = require('supertest');
// const app = require('../app');
// const { usersModel } = require('../models');

// const testAuthLogin = {
//   email: 'test@test.com',
//   password: '12345678',
// };
// const testAuthRegister = {
//   name: 'User test',
//   age: 35,
//   email: 'test100@test.com',
//   password: '12345678',
// };

// /**
//  * Esto se va a ejecutar antes de las pruebas
//  */
// beforeAll(async () => {
//   await usersModel.deleteMany();
// });

// test('Esto debería retornar un 404', async () => {
//   const response = await request(app)
//     .post('/api/auth/login')
//     .send(testAuthLogin);
//   expect(response.statusCode).toEqual(404);
// });

// test('Esto debería retornar un 201', async () => {
//   const response = await request(app)
//     .post('/api/auth/register')
//     .send(testAuthRegister);
//   expect(response.statusCode).toEqual(201);
//   expect(response.body).toHaveProperty('data');
//   expect(response.body).toHaveProperty('data.token');
//   expect(response.body).toHaveProperty('data.user');
// });

// test('esto deberia de retornar password no valido 403', async () => {
//   const newTestAuthLogin = { ...testAuthLogin, password: '22222222' };
//   const response = await request(app)
//     .post('/api/auth/login')
//     .send(newTestAuthLogin);
//   expect(response.statusCode).toEqual(403);
// });

// test('esto deberia de retornar 200 login exitoso', async () => {
//   const response = await request(app)
//     .post('/api/auth/login')
//     .send(testAuthLogin);
//   expect(response.statusCode).toEqual(200);
// });
const request = require('supertest');
const app = require('../app');
const { usersModel } = require('../models');
const { testAuthLogin, testAuthRegister } = require('./helper/helperData');

beforeAll(async () => {
  await usersModel.deleteMany({});
});

test('esto deberia de retornar 404', async () => {
  const response = await request(app)
    .post('/api/auth/login')
    .send(testAuthLogin);

  expect(response.statusCode).toEqual(404);
});

test('esto deberia de retornar 201', async () => {
  const response = await request(app)
    .post('/api/auth/register')
    .send(testAuthRegister);

  expect(response.statusCode).toEqual(201);
  expect(response.body).toHaveProperty('data');
  expect(response.body).toHaveProperty('data.token');
  expect(response.body).toHaveProperty('data.user');
});

test('esto deberia de retornar password no valido 401', async () => {
  const newTestAuthLogin = { ...testAuthLogin, password: '22222222' };
  const response = await request(app)
    .post('/api/auth/login')
    .send(newTestAuthLogin);

  expect(response.statusCode).toEqual(401);
});

test('esto deberia de retornar 200 login exitoso', async () => {
  const response = await request(app)
    .post('/api/auth/login')
    .send(testAuthLogin);

  expect(response.statusCode).toEqual(200);
});
