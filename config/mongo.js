const mongoose = require('mongoose');

const NODE_ENV = process.env.NODE_ENV;

const dbConnect = async () => {
  try {
    const DB_URI =
      NODE_ENV === 'test' ? process.env.DB_URI_TEST : process.env.DB_URI;
    mongoose.connect(DB_URI);

    console.log('Conexión Correcta');
  } catch (err) {
    console.log('Error de Conexión');
  }
};

module.exports = dbConnect;
