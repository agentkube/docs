import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const repo = 'https://github.com/agentkube';

export default defineConfig({
  site: 'https://docs.agentkube.com',
  redirects: {
    '/introduction': '/',
    '/settings/mcp': '/agents/mcp',
    '/settings/account': '/settings/custom-api',
    '/system-status': '/',
  },
  integrations: [
    starlight({
      title: 'Agentkube Docs',
      description: 'Documentation for Agentkube, an open source Kubernetes desktop app with AI features.',
      logo: {
        light: './src/assets/logo-dark.png',
        dark: './src/assets/logo-light.png',
        alt: 'Agentkube Docs',
        replacesTitle: true,
      },
      // Inline, because Chrome skips the page transition if this arrives with the stylesheet.
      head: [{ tag: 'style', content: '@view-transition { navigation: auto; }' }],
      customCss: ['./src/styles/theme.css', './src/styles/transitions.css'],
      components: { ThemeSelect: './src/components/ThemeSelect.astro' },
      editLink: { baseUrl: `${repo}/docs/edit/main/` },
      social: [
        { icon: 'github', label: 'GitHub', href: `${repo}/agentkube` },
        { icon: 'discord', label: 'Discord', href: 'https://discord.gg/UxnwzcjMWA' },
        { icon: 'x.com', label: 'X', href: 'https://x.com/agentkube' },
      ],
      sidebar: [
        { label: 'Get Started', items: ['index', 'setup'] },
        {
          label: 'Features',
          items: [
            'features/investigation',
            'features/editor',
            'features/recon-mode',
            'features/resource-canvas',
            'features/monitoring',
            'features/image-scan',
            'chat/side-chat',
            'chat/inline-chat',
            'integration/argocd',
            'integration/krr',
          ],
        },
        {
          label: 'Agents',
          items: [
            'agents/overview',
            'agents/tools-builtin',
            'agents/tools-extended',
            'agents/mcp',
            'agents/marketplace',
            'agents/context',
            'agents/rules',
          ],
        },
        {
          label: 'Settings',
          items: [
            'settings/custom-api',
            'settings/watcher',
            'settings/analytics',
            'settings/additional-config',
          ],
        },
        {
          label: 'Help',
          items: ['resources/troubleshooting', 'changelog', 'privacy', 'terms-of-services'],
        },
      ],
    }),
  ],
});
