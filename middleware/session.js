const { usersModel } = require('../models');
const { handleHttpError } = require('../utils/handleErrors');
const { verifyToken } = require('../utils/handleJwt');
const getProperties = require('../utils/handlePropertiesEngine');
const propertiesKey = getProperties();

const authMiddleware = async (req, res, next) => {
  try {
    if (!req.headers.authorization) {
      handleHttpError(res, 'TOKEN_NOT_FOUND', 401);
      return;
    }

    const token = req.headers.authorization.split(' ').pop();
    const dataToken = await verifyToken(token);

    if (!dataToken) {
      handleHttpError(res, 'TOKEN_NOT_FOUND', 401);
      return;
    }

    const query = {
      [propertiesKey.id]: dataToken[propertiesKey.id],
    };

    const user = await usersModel.findOne(query); //Se crea esa query para poder usar findOne que es un método común en mysql y en mongodb
    req.user = user; //Esto pega en la request el usuario, hace que desde el controlador se pueda obtener el usuario

    next();
  } catch (e) {
    handleHttpError(res, 'NOT_SESSION', 401);
  }
};

module.exports = authMiddleware;
