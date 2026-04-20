import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API Route for Inquiry
  app.post('/api/inquiry', (req, res) => {
    try {
      const { name, phone, email, service, date, message } = req.body;
      
      if (!name || !phone) {
        return res.status(400).json({ success: false, message: 'Name and Phone are required.' });
      }

      console.log('--- NEW INQUIRY RECEIVED ---');
      console.log(`Name: ${name}`);
      console.log(`Phone: ${phone}`);
      console.log(`Email: ${email || 'N/A'}`);
      console.log(`Service: ${service}`);
      console.log(`Date: ${date || 'N/A'}`);
      console.log(`Message: ${message || 'No message'}`);
      console.log('---------------------------');

      // Simulate a database save
      res.status(200).json({ success: true, message: 'Inquiry received successfully' });
    } catch (error) {
      console.error('Error handling inquiry:', error);
      res.status(500).json({ success: false, message: 'Internal server error' });
    }
  });

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Error starting server:', err);
});
