// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
  site: 'https://azito.app',
  integrations: [
    starlight({
      title: 'AZITO',
      description:
        'A self-hosted base of operations that unifies your AI coding agents into a single browser tab',
      logo: {
        src: './src/assets/wordmark.svg',
        replacesTitle: true,
      },
      favicon: '/favicon.svg',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/wireframeslayout/azito',
        },
      ],
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        ja: { label: '日本語', lang: 'ja' },
      },
      customCss: ['./src/styles/theme.css'],
      sidebar: [
        {
          label: 'Getting Started',
          translations: { ja: 'はじめに' },
          items: [
            { slug: 'docs' },
            { slug: 'docs/installation' },
            { slug: 'docs/first-project' },
            { slug: 'docs/mobile' },
          ],
        },
        {
          label: 'Core Concepts',
          translations: { ja: 'コアコンセプト' },
          items: [
            { slug: 'docs/concepts/unit-sidekick-operation' },
            { slug: 'docs/concepts/tasks-and-worktrees' },
            { slug: 'docs/concepts/servers' },
          ],
        },
        {
          label: 'Guides',
          translations: { ja: 'ガイド' },
          items: [
            { slug: 'docs/guides/projects' },
            { slug: 'docs/guides/tasks' },
            { slug: 'docs/guides/autonomous-execution' },
            { slug: 'docs/guides/github-integration' },
            { slug: 'docs/guides/browser' },
            { slug: 'docs/guides/storage' },
          ],
        },
        {
          label: 'Reference',
          translations: { ja: 'リファレンス' },
          items: [
            { slug: 'docs/reference/azt-harness' },
            { slug: 'docs/reference/azt-skills' },
            { slug: 'docs/reference/environment' },
            { slug: 'docs/reference/tmux' },
          ],
        },
        {
          label: 'Development',
          translations: { ja: '開発者向け' },
          items: [{ slug: 'docs/development' }],
        },
      ],
    }),
  ],
});
