import prisma from '../../../../lib/prisma';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { id } = req.query;
    const limit = parseInt(req.query.limit) || 4;

    // Get total count of products to determine a random offset
    const totalProducts = await prisma.products.count({
      where: {
        NOT: { id: Number(id) } // Exclude the current product
      }
    });

    let similarProducts = [];

    if (totalProducts > 0) {
      // Generate a random offset
      const randomOffset = Math.floor(Math.random() * Math.max(0, totalProducts - limit));

      // Fetch random products, excluding the current product
      similarProducts = await prisma.products.findMany({
        where: {
          NOT: { id: Number(id) }
        },
        take: limit,
        skip: randomOffset, // Apply random offset
        include: {
        category: {
          select: { name: true }
        },
          product_images: true
        }
      });

      // If not enough products are returned due to offset, fetch from the beginning
      if (similarProducts.length < limit && totalProducts > limit) {
        const remainingLimit = limit - similarProducts.length;
        const fetchedIds = similarProducts.map(p => p.id);
        const additionalProducts = await prisma.products.findMany({
          where: {
            NOT: {
              id: { in: fetchedIds.concat(Number(id)) }
            }
          },
          take: remainingLimit,
          orderBy: { id: 'asc' }, // Fallback order
          include: {
            category: {
              select: { name: true }
            },
            product_images: true
          }
        });
        similarProducts = similarProducts.concat(additionalProducts);
      }
    }

    // Eğer categories ve product_images ilişkilerin isimleri farklıysa
    // buna göre model schema'na bakıp düzenle

    // Dönüşü orijinal query'ye benzer şekilde objeleştir
    const formattedProducts = similarProducts.map(p => ({
      ...p,
      category_name: p.category?.name || null,
      images: p.product_images?.map(img => ({
        id: img.id,
        url: img.url,
        alt: img.alt
      })) || []
    }));

    res.json(formattedProducts);
  } catch (err) {
    console.error('Benzer ürünler getirirken hata:', err);
    res.status(500).json({ message: 'Sunucu hatası.' });
  }
}
