const { matchedData } = require('express-validator');
const { encrypt, compare } = require('../utils/handlePassword');
const { tokenSign } = require('../utils/handleJwt');
const { usersModel } = require('../models');
const { handleHttpError } = require('../utils/handleErrors');

const registerCtrl = async (req, res) => {
  try {
    req = matchedData(req);
    const password = await encrypt(req.password);
    const body = { ...req, password };
    const dataUser = await usersModel.create(body);
    dataUser.set('password', undefined, { strict: false }); //Esto es para que en la respuesta no figure la contraseña

    const data = {
      token: await tokenSign(dataUser),
      user: dataUser,
    };
    res.status(201);
    res.send({ data });
  } catch (e) {
    console.log('Error: ', e);

    handleHttpError(res, 'ERROR_REGISTER_USER');
  }
};

const loginCtrl = async (req, res) => {
  try {
    req = matchedData(req);
    const user = await usersModel
      .findOne({ email: req.email })
      .select('password name role email'); //Esto es solo para mongodb, en caso de estar en sql comentar

    if (!user) {
      handleHttpError(res, 'USER_NOT_FOUND', 404);
      return;
    }

    const hashPassword = user.get('password');
    const check = await compare(req.password, hashPassword);

    if (!check) {
      handleHttpError(res, 'INVALID_PASSWORD', 401);
      return;
    }

    user.set('password', undefined, { strict: false });
    const data = {
      token: await tokenSign(user),
      user,
    };

    res.send({ data });
  } catch (e) {
    console.log('Error: ', e);

    handleHttpError(res, 'ERROR_LOGIN_USER', 403);
  }
};

module.exports = { registerCtrl, loginCtrl };
