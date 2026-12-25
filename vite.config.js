import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

// Vercel runs the api/ folder on the live site. This runs the same function
// for "npm run dev", so the enquiry form works on your computer too.
function localApi() {
  return {
    name: 'local-api',
    apply: 'serve',
    configureServer(server) {
      // Forget the old values first, so edits to .env.local take effect when Vite restarts.
      for (const key of ['EMAIL_USER', 'EMAIL_APP_PASSWORD', 'EMAIL_TO']) delete process.env[key];
      Object.assign(process.env, loadEnv('development', server.config.root, 'EMAIL_'));
      server.middlewares.use('/api/send-enquiry', async (req, res, next) => {
        if (req.method !== 'POST') return next();
        try {
          const chunks = [];
          for await (const chunk of req) chunks.push(chunk);
          const { POST } = await server.ssrLoadModule('/api/send-enquiry.js');
          const request = new Request(`http://${req.headers.host}${req.originalUrl}`, {
            method: 'POST',
            headers: req.headers,
            body: Buffer.concat(chunks),
          });
          const response = await POST(request);
          res.writeHead(response.status, Object.fromEntries(response.headers));
          res.end(await response.text());
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localApi()],
  build: {
    // The CSS minifier dropped an `!important` and shifted the hero layout.
    // The stylesheet is small, so ship it exactly as written.
    cssMinify: false,
  },
});
