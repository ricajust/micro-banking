const config = {
  name: 'shell',
  filename: 'remoteEntry.js',

  library: {
    type: 'module',
  },

  dts: false,

  remotes: {},

  shared: {
    '@angular/core': {
      singleton: true,
      requiredVersion: '^22.2.0',
    },
    '@angular/common': {
      singleton: true,
      requiredVersion: '^22.2.0',
    },
    '@angular/router': {
      singleton: true,
      requiredVersion: '^22.2.0',
    },
    rxjs: {
      singleton: true,
      requiredVersion: '^7.8.0',
    },
  },
};

export default config;
