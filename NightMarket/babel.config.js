module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // 👇 Required for expo-router (fixes the 'interface' error)
      'expo-router/babel',
      [
        'module-resolver',
        {
          alias: {
            '@': './', // allows imports like @/constants/theme
          },
        },
      ],
    ],
  };
};
