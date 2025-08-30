import prisma from '../../../lib/prisma'; // prisma client
import formidable from 'formidable';
import fs from 'fs';
import path from 'path';

export const config = {
  api: { bodyParser: false }
};

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const { category, brand, minPrice, maxPrice, sortBy, sortOrder } = req.query;

      // Filtreler için where objesi
      const where = {};
      const categoryId = Number(category);
      if (category && category !== 'all' && !isNaN(categoryId)) where.primary_category_id = categoryId;
      if (brand && brand !== 'all') where.brand = { contains: brand, mode: 'insensitive' };
      if (minPrice) where.price = { ...where.price, gte: parseFloat(minPrice) };
      if (maxPrice) where.price = { ...where.price, lte: parseFloat(maxPrice) };
      if (req.query.is_featured === 'true') where.is_featured = true;

      // Sıralama için orderBy objesi
      const validSortFields = ['price', 'name', 'created_at'];
      let orderBy = { created_at: 'desc' }; // default
      if (sortBy && validSortFields.includes(sortBy)) {
        const order = sortOrder && ['asc', 'desc'].includes(sortOrder.toLowerCase()) ? sortOrder.toLowerCase() : 'asc';
        orderBy = { [sortBy]: order };
      }

      const products = await prisma.products.findMany({
        where,
        orderBy,
        include: {
          category: { select: { name: true } },
          images: { orderBy: { id: 'asc' } }
        }
      });

      // Orijinal json_agg ile aynı yapıyı oluştur
      const formatted = products.map(p => ({
        ...p,
        category_name: p.category?.name || null,
        images: p.images.map(img => ({
          id: img.id,
          url: img.url,
          alt: img.alt
        }))
      }));

      return res.json(formatted);
    } catch (err) {
      console.error('Ürünleri getirirken hata oluştu:', err);
      return res.status(500).json({ message: 'Sunucu hatası.' });
    }
  }

  if (req.method === 'POST') {
    try {
      const form = formidable({ maxFileSize: 10 * 1024 * 1024, allowEmptyFiles: false, multiples: true });
      const [fields, files] = await new Promise((resolve, reject) => {
        form.parse(req, (err, fields, files) => {
          if (err) reject(err);
          else resolve([fields, files]);
        });
      });

      const name = fields.name?.[0];
      if (!name) return res.status(400).json({ message: 'Ürün adı gerekli.' });

      const slug = fields.slug?.[0] || name.toLowerCase().replace(/\s+/g, '-');
      const description = fields.description?.[0] || null;
      const price = fields.price?.[0] ? parseFloat(fields.price?.[0]) : 0;
      const old_price = fields.old_price?.[0] ? parseFloat(fields.old_price?.[0]) : null;
      let discount_percentage = null;
      if (old_price && price && old_price > price) {
        discount_percentage = Math.round(((old_price - price) / old_price) * 100);
      }
      const stock = fields.stock?.[0] ? parseInt(fields.stock?.[0]) : 0;
      const sku = fields.sku?.[0] || null;
      const brand = fields.brand?.[0] || null;
      const primary_category_id = fields.primary_category_id?.[0] ? Number(fields.primary_category_id?.[0]) : null;
      const is_new = fields.is_new?.[0] === 'true';
      const is_featured = fields.is_featured?.[0] === 'true';
      const is_slider = fields.is_slider?.[0] === 'true';
      const is_offer = fields.is_offer?.[0] === 'true';

      const product = await prisma.products.create({
        data: {
          name,
          slug,
          description,
          price,
          old_price,
          discount_percentage,
          stock,
          sku,
          brand,
          primary_category_id,
          is_new,
          is_featured,
          is_slider,
          is_offer
        }
      });

      const uploadedFiles = Array.isArray(files.productImages) ? files.productImages : files.productImages ? [files.productImages] : [];
      if (uploadedFiles.length > 0) {
        const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'products', slug);
        await fs.promises.mkdir(uploadDir, { recursive: true });

        for (const file of uploadedFiles) {
          const allowed = ['image/jpeg','image/jpg','image/png','image/gif','image/webp'];
          if (!allowed.includes(file.mimetype)) {
            return res.status(400).json({ message: `Geçersiz dosya tipi: ${file.mimetype}` });
          }
          const filename = uniqueFilename(uploadDir, file.originalFilename);
          const filePath = path.join(uploadDir, filename);
          await fs.promises.copyFile(file.filepath, filePath);
          await fs.promises.unlink(file.filepath);

          const imageUrl = `/uploads/products/${slug}/${filename}`;
          await prisma.product_images.create({
            data: {
              product_id: product.id,
              url: imageUrl,
              alt: `${name} - Product Image`
            }
          });
        }
      }

      // Yeni ürünü ve resimleri tekrar çek
      const productWithImages = await prisma.products.findUnique({
        where: { id: product.id },
        include: { images: true }
      });

      return res.status(201).json({ message: 'Ürün başarıyla eklendi.', product: productWithImages });
    } catch (err) {
      console.error('Ürün ekleme hatası:', err);
      return res.status(500).json({ message: 'Sunucu hatası.' });
    }
  }

  return res.status(405).json({ message: 'Method not allowed' });
}

function uniqueFilename(dir, original) {
  const ext = path.extname(original);
  const base = path.basename(original, ext);
  let name = original;
  let i = 1;
  while (fs.existsSync(path.join(dir, name))) {
    name = `${base}-${i}${ext}`;
    i++;
  }
  return name;
}
