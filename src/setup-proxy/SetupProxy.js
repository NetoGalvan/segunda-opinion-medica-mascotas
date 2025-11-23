const { createProxyMiddleware } = require("http-proxy-middleware");

// Este fucnión me ayuda a agregar en el Header los parametros de Autenticación en las peticiones
module.exports = app => {
  app.use(
      createProxyMiddleware('/somm/som_login',
      {
          target: 'https://servicios-bd-desarrollo-backend.continentalassist.com',
          changeOrigin: true
      })
  )
};