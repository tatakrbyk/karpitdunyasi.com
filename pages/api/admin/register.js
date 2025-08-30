import prisma from '../../../lib/prisma';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Access token gerekli.' });

    jwt.verify(token, process.env.JWT_SECRET || 'secret');

    const { username, email, password } = req.body || {};
    if (!username || !password) {
      return res.status(400).json({ message: 'Kullanıcı adı ve şifre gerekli.' });
    }

    const existingUser = await prisma.admin_users.findUnique({
      where: { username }
    });

    if (existingUser) {
      return res.status(409).json({ message: 'Bu kullanıcı adı zaten kullanılıyor.' });
    }

    const hashed = await bcrypt.hash(password, 10);

    // Prisma'da otomatik id artırımı olduğu için sequence reset vb. yapmaya gerek yok.

    const newUser = await prisma.admin_users.create({
      data: {
        username,
        email: email || null,
        password_hash: hashed,
      },
      select: {
        id: true,
        username: true,
        email: true,
        created_at: true,
      }
    });

    return res.status(201).json({ message: 'Kullanıcı başarıyla oluşturuldu.', user: newUser });
  } catch (err) {
    const message = err?.name === 'JsonWebTokenError' ? 'Geçersiz token.' : 'Sunucu hatası.';
    return res.status(err?.name === 'JsonWebTokenError' ? 403 : 500).json({ message });
  }
}
