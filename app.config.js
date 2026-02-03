const baseConfig = require('./app.json');

const appVariant = process.env.APP_VARIANT;
const isDev = appVariant === 'dev';

const iosBundleIdentifier = isDev
  ? 'com.edufelip.jobcircle.dev'
  : baseConfig.expo.ios.bundleIdentifier;

const androidPackage = isDev
  ? 'com.edufelip.jobcircle.dev'
  : baseConfig.expo.android.package;

module.exports = {
  ...baseConfig,
  expo: {
    ...baseConfig.expo,
    name: isDev ? `${baseConfig.expo.name} (dev)` : baseConfig.expo.name,
    ios: {
      ...baseConfig.expo.ios,
      bundleIdentifier: iosBundleIdentifier,
    },
    android: {
      ...baseConfig.expo.android,
      package: androidPackage,
    },
  },
};
