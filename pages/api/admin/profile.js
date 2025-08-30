import prisma from '../../../lib/prisma';
import jwt from 'jsonwebtoken';

export default async function handler(req, res) {
  if (req.method !== 'PUT') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Access token gerekli.' });

    const user = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const { username, email } = req.body || {};
    if (!username) return res.status(400).json({ message: 'Kullanıcı adı gerekli.' });

    const existingUser = await prisma.admin_users.findFirst({
      where: {
        username,
        NOT: { id: user.id }
      },
      select: { id: true }
    });

    if (existingUser) {
      return res.status(409).json({ message: 'Bu kullanıcı adı zaten kullanılıyor.' });
    }

    const updatedUser = await prisma.admin_users.update({
      where: { id: user.id },
      data: {
        username,
        email: email || null
      },
      select: {
        id: true,
        username: true,
        email: true
      }
    });

    return res.json({ message: 'Profil başarıyla güncellendi.', user: updatedUser });
  } catch (err) {
    const message = err?.name === 'JsonWebTokenError' ? 'Geçersiz token.' : 'Sunucu hatası.';
    return res.status(err?.name === 'JsonWebTokenError' ? 403 : 500).json({ message });
  }
}
