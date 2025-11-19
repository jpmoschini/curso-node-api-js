require('dotenv').config();
const express = require('express');
const cors = require('cors');
const swaggerUI = require('swagger-ui-express');
const dbConnectNoSql = require('./config/mongo');
const { dbConnectMySql } = require('./config/mysql');
const openApiConfiguration = require('./docs/swagger');
const app = express();
const ENGINE_DB = process.env.ENGINE_DB;
const NODE_ENV = process.env.NODE_ENV || 'development';

app.use(cors());
app.use(express.json());
app.use(express.static('storage'));

const port = process.env.PORT || 3000;

/**
 * Definir ruta de documentación
 */
app.use(
  '/documentation',
  swaggerUI.serve,
  swaggerUI.setup(openApiConfiguration)
);

/**
 * Aquí invocamos las rutas
 */
app.use('/api', require('./routes'));

if (NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log('App listening at port: ', port);
  });
}

ENGINE_DB === 'nosql' ? dbConnectNoSql() : dbConnectMySql();

module.exports = app;
