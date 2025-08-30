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
    const user = requireAuth(req);
    if (!user) return res.status(401).json({ message: 'Access token gerekli.' });

    if (req.method === 'PUT') {
      const { name, slug } = req.body || {};
      if (!name || !slug) return res.status(400).json({ message: 'Marka adı ve slug zorunludur.' });

      try {
        const brand = await prisma.brands.update({
          where: { id: Number(id) },
          data: {
            name,
            slug,
            updated_at: new Date(),
          },
        });
        return res.json({ message: 'Marka başarıyla güncellendi.', brand });
      } catch (err) {
        // Unique constraint error Prisma kodu
        if (err.code === 'P2002') {
          return res.status(409).json({ message: 'Marka adı veya slug zaten mevcut.' });
        }
        if (err.code === 'P2025') {
          // Record not found
          return res.status(404).json({ message: 'Marka bulunamadı.' });
        }
        throw err;
      }
    }

    if (req.method === 'DELETE') {
      try {
        const brand = await prisma.brands.delete({
          where: { id: Number(id) },
        });
        return res.json({ message: 'Marka başarıyla silindi.', id: brand.id });
      } catch (err) {
        if (err.code === 'P2025') {
          return res.status(404).json({ message: 'Marka bulunamadı.' });
        }
        throw err;
      }
    }

    res.status(405).json({ message: 'Method not allowed' });
  } catch (err) {
    const message = err?.name === 'JsonWebTokenError' ? 'Geçersiz token.' : 'Sunucu hatası.';
    return res.status(err?.name === 'JsonWebTokenError' ? 403 : 500).json({ message });
  }
}
