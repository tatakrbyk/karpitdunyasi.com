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
  return jwt.verify(token, process.env.JWT_SECRET || 'secret');
}

export default async function handler(req, res) {
  const { id } = req.query;
  try {
    const user = requireAuth(req);
    if (!user) return res.status(401).json({ message: 'Access token gerekli.' });

    if (req.method === 'GET') {
      const banner = await prisma.homepage_banners.findUnique({
        where: { id: Number(id) },
      });
      if (!banner) return res.status(404).json({ message: 'Banner bulunamadı.' });
      return res.json(banner);
    }

    if (req.method === 'PUT') {
      const form = formidable({ maxFileSize: 10 * 1024 * 1024, allowEmptyFiles: false, multiples: false });

      const parseForm = () =>
        new Promise((resolve, reject) => {
          form.parse(req, (err, fields, files) => {
            if (err) reject(err);
            else resolve([fields, files]);
          });
        });

      const [fields, files] = await parseForm();

      const title = Array.isArray(fields.title) ? fields.title[0] : fields.title;
      const link_url = Array.isArray(fields.link_url) ? fields.link_url[0] : fields.link_url;
      const display_order = Array.isArray(fields.display_order) ? fields.display_order[0] : fields.display_order;
      const is_active = Array.isArray(fields.is_active) ? fields.is_active[0] : fields.is_active;

      // get current
      const current = await prisma.homepage_banners.findUnique({ where: { id: Number(id) } });
      if (!current) return res.status(404).json({ message: 'Banner bulunamadı.' });
      let image_url = current.image_url;

      const image = files.image;
      if (image) {
        const allowed = ['image/jpeg','image/jpg','image/png','image/gif','image/webp'];
        const file = Array.isArray(image) ? image[0] : image;
        if (!allowed.includes(file.mimetype)) {
          return res.status(400).json({ message: `Geçersiz dosya tipi: ${file.mimetype}` });
        }
        const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'banners');
        await fs.promises.mkdir(uploadDir, { recursive: true });
        const filename = uniqueFilename(uploadDir, file.originalFilename);
        const filePath = path.join(uploadDir, filename);
        await fs.promises.copyFile(file.filepath, filePath);
        await fs.promises.unlink(file.filepath);
        image_url = `/uploads/banners/${filename}`;
      }

      const updatedBanner = await prisma.homepage_banners.update({
        where: { id: Number(id) },
        data: {
          title,
          image_url,
          link_url: link_url || null,
          display_order: display_order ? Number(display_order) : 0,
          is_active: is_active !== 'false',
          updated_at: new Date(),
        },
      });

      return res.json({ message: 'Banner güncellendi.', banner: updatedBanner });
    }

    if (req.method === 'DELETE') {
      const deletedBanner = await prisma.homepage_banners.delete({
        where: { id: Number(id) },
      }).catch(() => null);

      if (!deletedBanner) return res.status(404).json({ message: 'Banner bulunamadı.' });
      return res.json({ message: 'Banner silindi.', id: deletedBanner.id });
    }

    return res.status(405).json({ message: 'Method not allowed' });
  } catch (err) {
    const message = err?.name === 'JsonWebTokenError' ? 'Geçersiz token.' : 'Sunucu hatası.';
    return res.status(err?.name === 'JsonWebTokenError' ? 403 : 500).json({ message });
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
