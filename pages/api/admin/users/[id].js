import prisma from '../../../../lib/prisma';
import jwt from 'jsonwebtoken';

function requireAuth(req) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return null;
  return jwt.verify(token, process.env.JWT_SECRET || 'secret');
}

export default async function handler(req, res) {
  if (req.method !== 'DELETE') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const user = requireAuth(req);
    if (!user) return res.status(401).json({ message: 'Access token gerekli.' });

    const { id } = req.query;
    const deletedUser = await prisma.admin_users.deleteMany({
      where: { id: Number(id) }
    });

    if (deletedUser.count === 0) {
      return res.status(404).json({ message: 'Kullanıcı bulunamadı.' });
    }

    return res.json({ message: 'Kullanıcı başarıyla silindi.', id: Number(id) });
  } catch (err) {
    const message = err?.name === 'JsonWebTokenError' ? 'Geçersiz token.' : 'Sunucu hatası.';
    return res.status(err?.name === 'JsonWebTokenError' ? 403 : 500).json({ message });
  }
}
