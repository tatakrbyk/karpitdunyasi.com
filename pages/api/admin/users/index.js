import prisma from '../../../../lib/prisma';
import jwt from 'jsonwebtoken';

function requireAuth(req) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return null;
  return jwt.verify(token, process.env.JWT_SECRET || 'secret');
}

export default async function handler(req, res) {
  try {
    const user = requireAuth(req);
    if (!user) return res.status(401).json({ message: 'Access token gerekli.' });

    if (req.method === 'GET') {
      const users = await prisma.admin_users.findMany({
        select: {
          id: true,
          username: true,
          email: true,
          created_at: true,
        },
        orderBy: {
          created_at: 'desc',
        },
      });
      return res.json(users);
    }

    res.status(405).json({ message: 'Method not allowed' });
  } catch (err) {
    const message = err?.name === 'JsonWebTokenError' ? 'Geçersiz token.' : 'Sunucu hatası.';
    return res.status(err?.name === 'JsonWebTokenError' ? 403 : 500).json({ message });
  }
}
