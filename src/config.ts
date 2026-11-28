// src/config.ts — site settings: your name, URL, menu links and social profiles.
// Everything you *write* (home page, about, blog posts) lives in src/content/ as Markdown instead.
import defaultOgImage from './assets/og-default.png';

export const site = {
  name: 'Ananya Chaudhuri',
  description: 'Personal website and writing of Ananya Chaudhuri.',
  url: 'https://ananya-chaudhuri.github.io',
  locale: 'en', // 'en' | 'ko' | 'hu' — UI strings come from src/i18n/<locale>.ts
  author: 'Ananya Chaudhuri',
  defaultOgImage, // 1200×630. A post's heroImage takes precedence
} as const;

export const nav = {
  header: [
    { label: 'Blog', href: '/blog' },
    { label: 'About', href: '/about' },
    // { label: 'Contact', href: '/contact' }, // turn on after adding forms.web3formsKey below
  ],
  // Footer link groups, e.g. { title: 'Elsewhere', links: [{ label: 'Now', href: '/now' }] }
  footer: [] as { title: string; links: { label: string; href: string }[] }[],
  social: [
    // { label: 'GitHub', href: 'https://github.com/ananya-chaudhuri', icon: 'lucide:github' },
    {
      label: 'LinkedIn',
      href: 'https://in.linkedin.com/in/ananya-chaudhuri-b0996017a',
      icon: 'lucide:linkedin',
    },
    // { label: 'Email', href: 'mailto:you@example.com', icon: 'lucide:mail' },
    // Icons are Lucide names (https://lucide.dev/icons), e.g. { label: 'Mastodon', href: '…', icon: 'lucide:at-sign' }
  ],
} as const;

export const seo = {
  titleTemplate: `%s · ${site.name}`,
  twitterHandle: '',
  jsonLd: { type: 'Person' as 'Person' | 'Organization', name: site.author },
};

export const blog = {
  postsPerPage: 10,
  dropCap: true, // Drop the first letter of a post two lines, in the accent color
};

export const features = {
  darkMode: true,
};

// Forms post to static-friendly services. With an empty value the form still renders but won't submit.
export const forms = {
  web3formsKey: '', // /contact — access key from https://web3forms.com
  newsletter: {
    action: '', // subscribe URL that accepts a single `email` field
  },
};

export const analytics = {
  provider: null as null | 'plausible' | 'ga4' | 'umami',
  id: '',
  // Self-hosted Plausible or Umami: the origin serving the script, no trailing slash.
  // Empty means the hosted service. GA4 ignores it.
  host: '',
};
