import prisma from '../../../lib/prisma';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { id } = req.query;
    const productId = Number(id);

    const product = await prisma.products.findUnique({
      where: { id: productId },
      include: {
        categories: {
          select: { name: true }
        },
        product_images: {
          orderBy: { id: 'asc' }
        }
      }
    });

    if (!product) {
      return res.status(404).json({ message: 'Ürün bulunamadı.' });
    }

    // Orijinal sorgudaki gibi category_name ekleyelim
    const result = {
      ...product,
      category_name: product.categories?.name || null,
      images: product.product_images.map(img => ({
        id: img.id,
        url: img.url,
        alt: img.alt
      }))
    };

    res.json(result);
  } catch (err) {
    console.error('Ürün getirirken hata oluştu:', err);
    res.status(500).json({ message: 'Sunucu hatası.' });
  }
}
