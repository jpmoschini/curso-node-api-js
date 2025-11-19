const { Sequelize } = require('sequelize');

const NODE_ENV = process.env.NODE_ENV;

const database =
  NODE_ENV === 'test'
    ? process.env.MYSQL_DATABASE_TEST
    : process.env.MYSQL_DATABASE;
const username = process.env.MYSQL_USER;
const password = process.env.MYSQL_PASSWORD;
const host = process.env.MYSQL_HOST;

const sequelize = new Sequelize(
  database,
  username,
  password,
  {
    host,
    dialect: 'mysql',
  },
  host
);

const dbConnectMySql = async () => {
  try {
    await sequelize.authenticate();
    console.log('MySql conexión correcta');
  } catch (error) {
    console.log('MySql error de conexión', error);
  }
};

module.exports = { sequelize, dbConnectMySql };
