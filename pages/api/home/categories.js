import prisma from '../../../lib/prisma';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const settingsRecord = await prisma.page_settings.findUnique({
      where: { page_type: 'home' },
      select: { settings: true },
    });

    if (!settingsRecord || !settingsRecord.settings) {
      console.warn('⚠️ page_settings kaydı yok ya da boş.');
      return sendDefaultCategories(res);
    }

    let settings;
    try {
      settings = typeof settingsRecord.settings === 'object'
        ? settingsRecord.settings
        : JSON.parse(settingsRecord.settings);
    } catch (parseErr) {
      console.error('❌ JSON parse hatası:', parseErr);
      return sendDefaultCategories(res);
    }

    if (
      Array.isArray(settings.home_categories) &&
      settings.home_categories.length > 0
    ) {
      const categoryIds = settings.home_categories
        .slice(0, 10)
        .filter(id => typeof id === 'number');

      if (categoryIds.length === 0) {
        console.warn('⚠️ home_categories boş veya geçersiz.');
        return sendDefaultCategories(res);
      }

      const categories = await prisma.categories.findMany({
        where: {
          id: { in: categoryIds },
        },
        orderBy: { name: 'asc' },
      });

      return res.json(categories);
    } else {
      console.warn('⚠️ Ayarlarda geçerli home_categories yok.');
      return sendDefaultCategories(res);
    }
  } catch (err) {
    console.error('🔥 Anasayfa kategorileri getirirken hata:', err);
    return sendDefaultCategories(res);
  }
}

async function sendDefaultCategories(res) {
  try {
    const fallback = await prisma.categories.findMany({
      orderBy: { name: 'asc' },
      take: 10,
    });
    return res.json(fallback);
  } catch (err) {
    console.error('🔥 Default kategori getirirken hata:', err);
    return res.status(500).json({
      message: 'Varsayılan kategoriler yüklenemedi.',
      error: err?.message || String(err),
    });
  }
}
