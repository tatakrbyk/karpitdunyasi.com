import prisma from '../../../lib/prisma';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export default async function handler(req, res) {
  if (req.method !== 'PUT') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Access token gerekli.' });

    const tokenUser = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const { currentPassword, newPassword } = req.body || {};
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Mevcut şifre ve yeni şifre gerekli.' });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'Yeni şifre en az 6 karakter olmalıdır.' });
    }

    const user = await prisma.admin_users.findUnique({
      where: { id: tokenUser.id }
    });

    if (!user) {
      return res.status(404).json({ message: 'Kullanıcı bulunamadı.' });
    }

    const isCurrentValid = await bcrypt.compare(currentPassword, user.password_hash);
    if (!isCurrentValid) {
      return res.status(400).json({ message: 'Mevcut şifre yanlış.' });
    }

    const hashed = await bcrypt.hash(newPassword, 10);
    await prisma.admin_users.update({
      where: { id: tokenUser.id },
      data: { password_hash: hashed }
    });

    return res.json({ message: 'Şifre başarıyla değiştirildi.' });
  } catch (err) {
    const message = err?.name === 'JsonWebTokenError' ? 'Geçersiz token.' : 'Sunucu hatası.';
    return res.status(err?.name === 'JsonWebTokenError' ? 403 : 500).json({ message });
  }
}
