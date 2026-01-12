const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
  // CRA loads .env for the dev server too.
  // This proxy lets the UI call /api/* while the backend routes are typically /*.
  const target = process.env.REACT_APP_PROXY_TARGET || 'http://localhost:5230';

  app.use(
    '/api',
    createProxyMiddleware({
      target,
      changeOrigin: true,
      logLevel: 'warn',
      pathRewrite: {
        '^/api': '',
      },
    })
  );
};
