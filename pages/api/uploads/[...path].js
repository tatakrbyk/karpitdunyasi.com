import { createReadStream } from 'fs';
import { join } from 'path';
import { stat } from 'fs/promises';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { path } = req.query;
  const filePath = join(process.cwd(), 'public', 'uploads', ...path);

  try {
    const stats = await stat(filePath);
    
    if (!stats.isFile()) {
      return res.status(404).json({ message: 'File not found' });
    }

    // Set appropriate headers
    const ext = path[path.length - 1].split('.').pop().toLowerCase();
    const mimeTypes = {
      'jpg': 'image/jpeg',
      'jpeg': 'image/jpeg',
      'png': 'image/png',
      'gif': 'image/gif',
      'webp': 'image/webp',
      'pdf': 'application/pdf'
    };

    res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream');
    res.setHeader('Content-Length', stats.size);
    res.setHeader('Cache-Control', 'public, max-age=31536000'); // 1 year cache

    // Stream the file
    const stream = createReadStream(filePath);
    stream.pipe(res);
  } catch (error) {
    console.error('File serve error:', error);
    res.status(404).json({ message: 'File not found' });
  }
}
