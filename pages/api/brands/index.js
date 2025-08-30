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
  try {
    if (req.method === 'GET') {
      const brands = await prisma.brands.findMany({
        orderBy: { name: 'asc' }
      });
      return res.json(brands);
    }

    if (req.method === 'POST') {
      const user = requireAuth(req);
      if (!user) return res.status(401).json({ message: 'Access token gerekli.' });

      const { name, slug } = req.body || {};
      if (!name || !slug) return res.status(400).json({ message: 'Marka adı ve slug zorunludur.' });

      try {
        const brand = await prisma.brands.create({
          data: { name, slug }
        });
        return res.status(201).json({ message: 'Marka başarıyla eklendi.', brand });
      } catch (err) {
        // Unique constraint violation Prisma error code
        if (err.code === 'P2002') {
          return res.status(409).json({ message: 'Marka adı veya slug zaten mevcut.' });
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
