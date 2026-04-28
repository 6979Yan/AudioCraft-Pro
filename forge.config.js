const { VitePlugin } = require('@electron-forge/plugin-vite');

module.exports = {
  packagerConfig: {
    name: 'AudioCraft Pro',
    executableName: 'audiocraft-pro',
    asar: true,
    extraResource: [
      'node_modules/sql.js/dist/sql-wasm.wasm'
    ],
    appCopyright: 'Copyright © 2025 言',
    appVersion: '1.0.0',
    buildVersion: '1.0.0',
    win32metadata: {
      CompanyName: '言',
      FileDescription: '让音频创作像编辑文字一样简单',
      ProductName: 'AudioCraft Pro',
      InternalName: 'AudioCraft Pro'
    }
  },
  rebuildConfig: {},
  makers: [
    {
      name: '@electron-forge/maker-squirrel',
      config: {
        name: 'AudioCraftPro',
        authors: '言',
        description: '让音频创作像编辑文字一样简单',
        copyright: 'Copyright © 2025 言',
      },
    },
    {
      name: '@electron-forge/maker-zip',
      platforms: ['win32'],
    },
  ],
  plugins: [
    {
      name: '@electron-forge/plugin-auto-unpack-natives',
      config: {},
    },
    new VitePlugin({
      // Vite配置
      build: [
        {
          // 主进程
          entry: 'src/main/index.ts',
          config: 'vite.main.config.ts',
        },
        {
          // 预加载脚本
          entry: 'src/main/preload.ts',
          config: 'vite.preload.config.ts',
        },
      ],
      renderer: [
        {
          name: 'main_window',
          config: 'vite.renderer.config.ts',
        },
      ],
    }),
  ],
};
