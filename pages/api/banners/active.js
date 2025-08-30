import prisma from '../../../lib/prisma';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const banners = await prisma.homepage_banners.findMany({
      where: { is_active: true },
      orderBy: [
        { display_order: 'asc' },
        { created_at: 'desc' }
      ],
    });

    res.json(banners);
  } catch (err) {
    console.error('Aktif bannerları getirirken hata:', err?.message || err);
    res.status(500).json({ message: 'Sunucu hatası.', error: err?.message || String(err) });
  }
}
