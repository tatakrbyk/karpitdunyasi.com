import prisma from '../../../lib/prisma';

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      // Kategorileri ve ürün sayısını getirme
      const categories = await prisma.categories.findMany({
        select: {
          id: true,
          name: true,
          slug: true,
          description: true,
          // Prisma'da count için ilişkili tablodan aggregate kullanılır
          _count: {
            select: { products: true }
          }
        },
        orderBy: { name: 'asc' }
      });

      // product_count olarak _count.products alanını set et
      const formatted = categories.map(cat => ({
        ...cat,
        product_count: cat._count.products
      }));

      return res.json(formatted);
    }

    if (req.method === 'POST') {
      const { name, slug, description } = req.body || {};
      if (!name) {
        return res.status(400).json({ message: 'Kategori adı zorunludur.' });
      }

      try {
        const generatedSlug = slug || name.toLowerCase().replace(/\s+/g, '-');

        const category = await prisma.categories.create({
          data: {
            name,
            slug: generatedSlug,
            description: description || null
          }
        });

        return res.status(201).json({ message: 'Kategori başarıyla eklendi.', category });
      } catch (err) {
        // Unique constraint hatası kodu Prisma'da farklı olabilir, genelde P2002
        if (err.code === 'P2002') {
          return res.status(409).json({ message: 'Kategori adı veya slug zaten mevcut.' });
        }
        throw err;
      }
    }

    return res.status(405).json({ message: 'Method not allowed' });
  } catch (err) {
    console.error('Kategori isteği hatası:', err?.message || err);
    return res.status(500).json({ message: 'Sunucu hatası.', error: err?.message || String(err) });
  }
}
