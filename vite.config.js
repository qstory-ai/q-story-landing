import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        partner: 'partner.html',
        browse: 'browse.html',
        reviews: 'reviews.html',
        membership: 'membership.html',
        app: 'app.html',
      },
    },
  },
});
