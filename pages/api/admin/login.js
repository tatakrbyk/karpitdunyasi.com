import prisma from '../../../lib/prisma';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    const { username, password } = req.body;
    
    console.log('Giriş denemesi:', { username, password: password ? '***' : 'boş' });
    
    if (!username || !password) {
        return res.status(400).json({ message: 'Kullanıcı adı ve şifre gerekli.' });
    }
    
    try {
        const userRecord = await prisma.admin_users.findUnique({ where: { username } });
        if (!userRecord) {
            return res.status(401).json({ message: 'Geçersiz kullanıcı adı veya şifre.' });
        }
        const user = userRecord;
        const passwordHash = user.password_hash;
        
        if (!passwordHash) {
            console.error('Kullanıcının password_hash alanı bulunamadı. Mevcut alanlar:', Object.keys(user));
            return res.status(401).json({ message: 'Geçersiz kullanıcı adı veya şifre.' });
        }
        
        console.log('Şifre karşılaştırması yapılıyor...');
        const isPasswordValid = await bcrypt.compare(password, passwordHash);
        console.log('Şifre doğrulama sonucu:', isPasswordValid);
        
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Geçersiz kullanıcı adı veya şifre.' });
        }
        
        const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET || 'secret', { expiresIn: '24h' });
        
        console.log('Giriş başarılı:', user.username);
        
        res.json({
            message: 'Giriş başarılı.',
            token: token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email
            }
        });
    } catch (err) {
        console.error('Admin giriş hatası:', err?.message || err);
        res.status(500).json({ message: 'Sunucu hatası.', error: err?.message || String(err) });
    }
}
