const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;
const getProperties = require('../utils/handlePropertiesEngine');
const propertiesKey = getProperties();

const tokenSign = async (user) => {
  const sign = jwt.sign(
    {
      [propertiesKey.id]: user._id, //Recibe dinámicamente id o _id según el motor de DB (se maneja en handler)
      role: user.role,
    },
    JWT_SECRET,
    {
      expiresIn: '2h',
    }
  );
  return sign;
};

const verifyToken = async (tokenJwt) => {
  try {
    return jwt.verify(tokenJwt, JWT_SECRET);
  } catch (e) {
    return null;
  }
};

module.exports = { tokenSign, verifyToken };
