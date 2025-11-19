const customHeader = (req, res, next) => {
  try {
    const apikey = req.headers.api_key;

    if (apikey === 'pepito_01') {
      next();
    } else {
      res.status(403);
      res.send({ error: 'Api_key incorrecta' });
    }
  } catch (e) {
    res.status(403);
    res.send({ error: 'Algo salió mal en el custom header' });
  }
};

module.exports = customHeader;
