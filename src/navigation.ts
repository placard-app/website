import type { CallToAction } from '~/types';

export const headerData = {
  links: [
    { text: 'AI & MCP', href: '/#ai-mcp' },
    { text: 'Modules', href: '/plugins' },
    { text: 'Documentation', href: '/docs' },
  ],
  actions: [{ text: 'Install Placard', href: '/docs/install', variant: 'primary' }] satisfies CallToAction[],
};
export const footerData = {
  links: [],
  secondaryLinks: [
    { text: 'GitHub', href: 'https://github.com/placard-app/core' },
    { text: 'AGPL-3.0', href: 'https://github.com/placard-app/core/blob/main/LICENSE' },
  ],
  socialLinks: [],
  footNote: 'Your places. On your cards. On your server.',
};
