import prisma from '../../../lib/prisma';
import jwt from 'jsonwebtoken';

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
  const { id } = req.query;

  try {
    if (req.method === 'PUT') {
      const user = requireAuth(req);
      if (!user) return res.status(401).json({ message: 'Access token gerekli.' });

      const { name, slug, description } = req.body || {};
      if (!name) return res.status(400).json({ message: 'Kategori adı zorunludur.' });

      try {
        const updatedCategory = await prisma.categories.update({
          where: { id: Number(id) },
          data: {
            name,
            slug: slug || name.toLowerCase().replace(/\s+/g, '-'),
            description: description || null,
            updated_at: new Date()
          }
        });
        return res.json({ message: 'Kategori başarıyla güncellendi.', category: updatedCategory });
      } catch (err) {
        // Prisma unique constraint violation
        if (err.code === 'P2002') {
          return res.status(409).json({ message: 'Kategori adı veya slug zaten mevcut.' });
        }
        throw err;
      }
    }

    if (req.method === 'DELETE') {
      const user = requireAuth(req);
      if (!user) return res.status(401).json({ message: 'Access token gerekli.' });

      try {
        const deletedCategory = await prisma.categories.delete({
          where: { id: Number(id) }
        });
        return res.json({ message: 'Kategori başarıyla silindi.', id: deletedCategory.id });
      } catch (err) {
        if (err.code === 'P2025') { // Not found
          return res.status(404).json({ message: 'Kategori bulunamadı.' });
        }
        throw err;
      }
    }

    return res.status(405).json({ message: 'Method not allowed' });
  } catch (err) {
    const message = err?.name === 'JsonWebTokenError' ? 'Geçersiz token.' : 'Sunucu hatası.';
    return res.status(err?.name === 'JsonWebTokenError' ? 403 : 500).json({ message });
  }
}
