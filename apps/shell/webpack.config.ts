/// <reference types="node" />
import { ModuleFederationPlugin } from '@module-federation/enhanced/rspack';
import { join } from 'node:path';

import mf from './module-federation.config';

export default {
  output: {
    uniqueName: mf.name,
    publicPath: 'auto',
    module: true,
  },

  resolve: {
    modules: ['node_modules', join(__dirname, '../..')],
  },

  optimization: {
    ...(process.env['RSPACK_SERVE'] || process.env['WEBPACK_SERVE']
      ? {}
      : { runtimeChunk: false }),

    splitChunks: {
      cacheGroups: {
        default: false as const,
        common: false as const,
      },
    },
  },

  plugins: [new ModuleFederationPlugin(mf)],
};
