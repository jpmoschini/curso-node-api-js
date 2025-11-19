const { handleHttpError } = require('../utils/handleErrors');

const checkRol = (roles) => (req, res, next) => {
  try {
    const { user } = req;
    const rolesByUser = user.role;

    const checkValueRol = roles.some((rolSingle) =>
      rolesByUser.includes(rolSingle)
    );
    if (!checkValueRol) {
      handleHttpError(res, 'INVALID_PERMISSIONS', 403);
    }
    next();
  } catch (e) {
    handleHttpError(res, 'ERROR_PERMISSIONS', 403);
  }
};

module.exports = checkRol;
