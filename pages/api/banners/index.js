import prisma from '../../../lib/prisma';
import formidable from 'formidable';
import fs from 'fs';
import path from 'path';
import jwt from 'jsonwebtoken';

export const config = { api: { bodyParser: false } };

function requireAuth(req) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return null;
  try {
    return jwt.verify(token, process.env.JWT_SECRET || 'secret');
  } catch {
    return null;
  }
}

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const user = requireAuth(req);
      if (!user) return res.status(401).json({ message: 'Access token gerekli.' });

      const banners = await prisma.homepage_banners.findMany({
        orderBy: [
          { display_order: 'asc' },
          { created_at: 'desc' }
        ]
      });
      return res.json(banners);
    }

    if (req.method === 'POST') {
      const user = requireAuth(req);
      if (!user) return res.status(401).json({ message: 'Access token gerekli.' });

      const form = formidable({ maxFileSize: 10 * 1024 * 1024, allowEmptyFiles: false, multiples: false });
      const [fields, files] = await new Promise((resolve, reject) => {
        form.parse(req, (err, fields, files) => {
          if (err) reject(err);
          else resolve([fields, files]);
        });
      });

      const title = Array.isArray(fields.title) ? fields.title[0] : fields.title;
      const link_url = Array.isArray(fields.link_url) ? fields.link_url[0] : fields.link_url;
      const display_order = parseInt(Array.isArray(fields.display_order) ? fields.display_order[0] : fields.display_order || '0');
      const is_active = (Array.isArray(fields.is_active) ? fields.is_active[0] : fields.is_active) !== 'false';

      if (!title || !files.image) {
        return res.status(400).json({ message: 'Başlık ve görsel zorunludur.' });
      }

      const file = Array.isArray(files.image) ? files.image[0] : files.image;
      const allowed = ['image/jpeg','image/jpg','image/png','image/gif','image/webp'];
      if (!allowed.includes(file.mimetype)) {
        return res.status(400).json({ message: `Geçersiz dosya tipi: ${file.mimetype}` });
      }

      const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'banners');
      await fs.promises.mkdir(uploadDir, { recursive: true });

      const filename = uniqueFilename(uploadDir, file.originalFilename);
      const filePath = path.join(uploadDir, filename);
      await fs.promises.copyFile(file.filepath, filePath);
      await fs.promises.unlink(file.filepath);

      const image_url = `/uploads/banners/${filename}`;

      const banner = await prisma.homepage_banners.create({
        data: {
          title: title.trim(),
          image_url,
          link_url: link_url && link_url.trim() ? link_url.trim() : null,
          display_order: display_order || 0,
          is_active: !!is_active,
          created_at: new Date(),
          updated_at: new Date(),
        }
      });

      return res.status(201).json({ message: 'Banner başarıyla eklendi', banner });
    }

    return res.status(405).json({ message: 'Method not allowed' });
  } catch (err) {
    console.error('Banners endpoint error:', err);
    return res.status(500).json({ message: 'Sunucu hatası.' });
  }
}

function uniqueFilename(dir, original) {
  const ext = path.extname(original);
  const base = path.basename(original, ext);
  let name = original;
  let i = 1;
  while (fs.existsSync(path.join(dir, name))) {
    name = `${base}-${i}${ext}`;
    i++;
  }
  return name;
}
