const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({

  name: 'academia-frontend',

  exposes: {
  './AppComponent': './src/app/app.component.ts', // ✅ Nome mais claro, caminho 100% correto
  './bootstrap': './src/bootstrap.ts'
  },

  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },

});
