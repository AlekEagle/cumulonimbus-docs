import { defineConfig } from 'vitepress';
import { withPwa } from '@vite-pwa/vitepress';

// https://vitepress.dev/reference/site-config
export default withPwa(
  defineConfig({
    pwa: {
      includeManifestIcons: false,
      generateSW: {
        globDirectory: './.vitepress/dist',
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
      },
      manifest: {
        scope: '/',
        start_url: '/',
        id: 'https://docs.cumulonimbus.link',
        name: 'Cumulonimbus Docs',
        short_name: 'Cumulonimbus Documentation',
        description: 'Cumulonimbus API Documentation',
        icons: [
          {
            src: 'https://cumulonimbus.link/icons/72x72.png',
            sizes: '72x72',
            type: 'image/png',
          },
          {
            src: 'https://cumulonimbus.link/icons/96x96.png',
            sizes: '96x96',
            type: 'image/png',
          },
          {
            src: 'https://cumulonimbus.link/icons/128x128.png',
            sizes: '128x128',
            type: 'image/png',
          },
          {
            src: 'https://cumulonimbus.link/icons/144x144.png',
            sizes: '144x144',
            type: 'image/png',
          },
          {
            src: 'https://cumulonimbus.link/icons/152x152.png',
            sizes: '152x152',
            type: 'image/png',
          },
          {
            src: 'https://cumulonimbus.link/icons/192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'https://cumulonimbus.link/icons/384x384.png',
            sizes: '384x384',
            type: 'image/png',
          },
          {
            src: 'https://cumulonimbus.link/icons/512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'https://cumulonimbus.link/icons/maskable.png',
            sizes: '1024x1024',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
        theme_color: '#3e63dd',
        background_color: '#1b1b1f',
        display: 'standalone',
        orientation: 'portrait',
      },
    },
    title: 'Cumulonimbus',
    description: 'API Documentation',
    themeConfig: {
      // https://vitepress.dev/reference/default-theme-config
      logo: 'https://cumulonimbus.link/Cumulonimbus.webp',
      nav: [
        { text: 'Home', link: '/' },
        { text: 'API', link: '/api/' },
        { text: 'Thumbnailer', link: '/thumbnailer/' },
        { text: 'Reference', link: '/reference/' },
      ],

      sidebar: [
        {
          text: 'Getting Started',
          link: '/api/',
          items: [
            {
              text: 'Account',
              link: '/api/account',
            },
            {
              text: 'Account Recovery',
              link: '/api/accountrecovery',
            },
            {
              text: 'Domain',
              link: '/api/domain',
            },
            {
              text: 'File',
              link: '/api/file',
            },
            {
              text: 'Instruction',
              link: '/api/instruction',
            },
            {
              text: 'Kill Switches',
              link: '/api/killswitches',
            },
            {
              text: 'Second Factors',
              link: '/api/secondfactor',
            },
            {
              text: 'Session',
              link: '/api/session',
            },
            {
              text: 'Utility',
              link: '/api/utility',
            },
          ],
        },
        {
          text: 'Thumbnailer',
          link: '/thumbnailer/',
        },
        {
          text: 'Reference',
          link: '/reference/',
          items: [
            {
              text: 'Structures',
              link: '/reference/structures',
            },
            {
              text: 'Successes',
              link: '/reference/successes',
            },
            {
              text: 'Errors',
              link: '/reference/errors',
            },
          ],
        },
        {
          text: 'License',
          link: '/license',
        },
      ],

      socialLinks: [
        {
          icon: 'discord',
          link: 'https://alekeagle.com/d',
        },
        {
          icon: 'github',
          link: 'https://github.com/AlekEagle/cumulonimbus-docs',
        },
      ],
      footer: {
        message: 'Made with ❤️ by Alek Evans (AlekEagle)',
        copyright:
          'Docs licensed under <a href="/license">CC BY-SA 4.0</a>, code examples under <a href="/license">0BSD</a>.',
      },
    },
    srcDir: 'src',
    cleanUrls: true,
    head: [
      [
        'link',
        {
          rel: 'icon',
          href: 'https://cumulonimbus.link/Cumulonimbus.webp',
        },
      ],
      [
        'meta',
        {
          name: 'og:image',
          content: 'https://cumulonimbus.link/Cumulonimbus.webp',
        },
      ],
    ],
    sitemap: {
      hostname: 'https://docs.cumulonimbus.link',
    },
  }),
);
