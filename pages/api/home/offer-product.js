import prisma from '../../../lib/prisma';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Sayfa ayarlarından fırsat ürünü ID'sini al
    const settings = await prisma.page_settings.findUnique({
      where: { page_type: 'index' },
    });

    if (!settings || !settings.settings) {
      return res.json(null);
    }

    let parsedSettings;
    try {
      parsedSettings = typeof settings.settings === 'object'
        ? settings.settings
        : JSON.parse(settings.settings);
    } catch (parseErr) {
      console.error('JSON parse error for offer product settings:', parseErr);
      return res.json(null);
    }

    if (!parsedSettings.offer_product) {
      return res.json(null);
    }

    // Fırsat ürününü getir (category ve images ilişkileri dahil)
    const product = await prisma.products.findUnique({
      where: { id: parsedSettings.offer_product },
      include: {
        category: true,
        images: true,
      },
    });

    if (!product) {
      return res.json(null);
    }

    res.json(product);
  } catch (err) {
    console.error('Fırsat ürünü getirirken hata:', err);
    res.status(500).json({ message: 'Sunucu hatası.', error: err.message });
  }
}
