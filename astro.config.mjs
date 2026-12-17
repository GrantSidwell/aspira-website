import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aspira.agency',
  // The final group presentation prints this spelling of the section 5 link,
  // so keep it working.
  redirects: {
    '/project/05-sustainability-&-carbon': '/project/05-sustainability-and-carbon',
  },
});
