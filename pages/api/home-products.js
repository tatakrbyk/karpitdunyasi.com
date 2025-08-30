import prisma from '../../lib/prisma';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const products = await prisma.products.findMany({
      where: {
        OR: [
          { is_featured: true },
          { is_new: true }
        ]
      },
      include: {
        category: {
          select: { name: true }
        },
        images: true
      },
      orderBy: {
        created_at: 'desc'
      },
      take: 12
    });

    // category_name'ı dışarı taşıyalım, pool sorgundaki gibi
    const formattedProducts = products.map(product => ({
      ...product,
      category_name: product.category?.name || null,
      images: product.images || []
    }));

    res.json(formattedProducts);
  } catch (err) {
    console.error('Anasayfa ürünleri getirirken hata oluştu:', err.message || err);
    res.status(500).json({ message: 'Sunucu hatası.', error: err.message || String(err) });
  }
}
